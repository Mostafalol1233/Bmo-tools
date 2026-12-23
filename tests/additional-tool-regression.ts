import assert from 'node:assert/strict';
import { additionalToolSpecs } from '../client/src/lib/additional-tool-specs';
import { countPromptTokens } from '../client/src/lib/prompt-token-estimator';
import { additionalToolTranslations } from '../client/src/lib/additional-tool-translations';

async function run(id: string, values: Record<string, string>, language: 'ar' | 'en' = 'en') {
  const spec = additionalToolSpecs[id];
  assert.ok(spec, `missing ${id}`);
  return spec.run(values, language);
}
async function rejects(id: string, values: Record<string, string>) {
  await assert.rejects(async () => run(id, values), `${id} must reject invalid input`);
}
const tests: Array<[string, () => Promise<void>]> = [
  ['redactor removes quoted and Basic credentials', async () => {
    const input = `{"password": "secret with spaces", "api_key": "abc-def"}\nAuthorization: Basic YWxhZGRpbjpvcGVuc2VzYW1l\nAuthorization: Bearer topsecret`;
    const output = (await run('secret-redactor', { text: input })).rows[0].value;
    for (const secret of ['secret with spaces', 'abc-def', 'YWxhZGRpbjpvcGVuc2VzYW1l', 'topsecret']) assert.ok(!output.includes(secret), `leaked ${secret}`);
  }],
  ['response JSON extractor separates adjacent objects', async () => {
    const result = await run('response-json-extractor', { text: 'Before {"a":1} middle {"b":2} after' });
    assert.deepEqual(JSON.parse(result.rows[0].value), { a: 1 });
  }],
  ['vectors reject empty comma-separated components', async () => {
    await rejects('embedding-vector-inspector', { text: '1,,2' });
    await rejects('embedding-similarity', { vectorA: '1,2,', vectorB: '1,2,3' });
  }],
  ['CSV conversion rejects duplicate headers and extra cells', async () => {
    await rejects('csv-to-json', { text: 'a,a\n1,2' });
    await rejects('csv-to-json', { text: 'a,b\n1,2,3' });
  }],
  ['XML formatter handles self-closing root and rejects mismatches', async () => {
    assert.ok((await run('xml-formatter', { text: '<root/>' })).rows[0].value.includes('<root/>'));
    await rejects('xml-formatter', { text: '<root><a></b></root>' });
    await rejects('xml-formatter', { text: '<one/><two/>' });
    const quoted = await run('xml-formatter', { text: '<root title="a > b"><item>text > preserved</item></root>' });
    assert.ok(quoted.rows[0].value.includes('title="a > b"'));
    assert.ok(quoted.rows[0].value.includes('text > preserved'));
  }],
  ['JSON schema infers mixed array items', async () => {
    const result = await run('json-schema-generator', { text: '[1,"a"]' });
    const schema = JSON.parse(result.rows[0].value);
    assert.ok(schema.items.anyOf?.some((x: { type: string }) => x.type === 'integer'));
    assert.ok(schema.items.anyOf?.some((x: { type: string }) => x.type === 'string'));
  }],
  ['cron rejects an out-of-range minute', async () => {
    await rejects('cron-expression-explainer', { text: '60 9 * * 1-5' });
  }],
  ['chat payload rejects invalid token count', async () => {
    await rejects('chat-payload-builder', { model: 'm', system: 's', user: 'u', temperature: '0', maxTokens: '-1' });
  }],
  ['prompt templates ignore inherited object properties', async () => {
    const result = await run('prompt-template-builder', { template: '{{toString}} {{__proto__}}', variables: '{"__proto__":"own"}' });
    assert.equal(result.rows[0].value, '{{toString}} own');
    assert.equal(result.rows[1].value, 'toString');
  }],
  ['transcript parser preserves continuation lines', async () => {
    const result = await run('transcript-to-chat-json', { text: 'User: first line\ncontinuation\nAssistant: done' });
    assert.equal(JSON.parse(result.rows[0].value)[0].content, 'first line\ncontinuation');
  }],
  ['chat conversion rejects multimodal content rather than dropping it', async () => {
    await rejects('chat-payload-converter', { messages: '[{"role":"user","content":[{"type":"image","url":"x"}]}]', direction: 'toOpenAI' });
  }],
  ['JSONL validator reports syntactically valid non-object rows', async () => {
    const result = await run('jsonl-dataset-validator', { text: '42\ntrue' });
    assert.match(result.rows[1].value, /expected a JSON object/);
  }],
  ['dataset deduplication is insensitive to object key order', async () => {
    const result = await run('prompt-dataset-cleaner', { jsonl: '{"a":1,"b":2}\n{"b":2,"a":1}', deduplicate: 'true' });
    assert.equal(result.rows[0].value.split('\n').length, 1);
  }],
  ['output similarity accounts for line order', async () => {
    const result = await run('model-output-comparator', { actual: 'a\nb', expected: 'b\na' });
    assert.equal(result.rows[1].value, '50.00%');
  }],
  ['timestamp unit is explicit and affects conversion', async () => {
    const millis = await run('unix-timestamp-converter', { value: '100000', unit: 'milliseconds' });
    const seconds = await run('unix-timestamp-converter', { value: '100000', unit: 'seconds' });
    assert.equal(millis.rows[2].value, '1970-01-01T00:01:40.000Z');
    assert.equal(seconds.rows[2].value, '1970-01-02T03:46:40.000Z');
  }],
  ['timezone converter handles source zones and daylight-saving transitions', async () => {
    const winter = await run('timezone-converter', { datetime: '2024-01-15T12:00', sourceZone: 'America/New_York', targetZone: 'UTC' });
    assert.equal(winter.rows[0].value, '2024-01-15T17:00:00.000Z');
    const fold = await run('timezone-converter', { datetime: '2024-11-03T01:30', sourceZone: 'America/New_York', targetZone: 'UTC' });
    assert.equal(fold.rows[0].value, '2024-11-03T05:30:00.000Z');
    await rejects('timezone-converter', { datetime: '2024-03-10T02:30', sourceZone: 'America/New_York', targetZone: 'UTC' });
  }],
  ['malformed URL encoding is rejected', async () => {
    await rejects('url-encoder-decoder', { text: '%E0%A4%A', mode: 'decode' });
    assert.equal((await run('url-encoder-decoder', { text: '100% complete', mode: 'encode' })).rows[0].value, '100%25%20complete');
    assert.equal((await run('url-encoder-decoder', { text: 'hello%20world', mode: 'decode' })).rows[0].value, 'hello world');
  }],
	['embedding similarity rejects zero vectors', async () => {
		await rejects('embedding-similarity', { vectorA: '0,0', vectorB: '1,2' });
	}],
	['template interpolation preserves structured JSON values', async () => {
		const result = await run('prompt-template-builder', { template: '{{object}} {{array}} {{null}} {{flag}} {{number}}', variables: '{"object":{"a":1},"array":[1,2],"null":null,"flag":true,"number":3 }' });
		assert.equal(result.rows[0].value, '{"a":1} [1,2] null true 3');
	}],
	['token budgets and counts reject fractional values', async () => {
		await rejects('context-window-planner', { system: '', user: '', retrieval: '', outputReserve: '1.5', contextLimit: '10', encoding: 'o200k_base' });
		await rejects('llm-cost-estimator', { inputTokens: '1.5', outputTokens: '0', inputRate: '2', outputRate: '4' });
	}],
	['token estimator bounds oversized input and payload rejects unsafe max tokens', async () => {
		await rejects('prompt-token-estimator', { text: 'x'.repeat(250001), encoding: 'o200k_base' });
		await rejects('chat-payload-builder', { model: 'm', system: 's', user: 'u', temperature: '0', maxTokens: '9007199254740993' });
	}],
		['tool builders reject malformed provider structures', async () => {
			await rejects('tool-schema-builder', { name: 'x', description: 'd', properties: '{"a":1}', required: '[]' });
			await rejects('tool-call-payload-builder', { messages: '[{"role":"user","content":[1]}]', tools: '[{"type":"function","function":{"name":"bad name","parameters":{"type":"object"}}}]', model: 'm' });
		}],
		['tool call payload validates message blocks and preserves valid function tools', async () => {
			const tools = '[{"type":"function","function":{"name":"lookup","parameters":{"type":"object"}}}]';
			await rejects('tool-call-payload-builder', { messages: '[{"role":"user","content":[1]}]', tools, model: 'm' });
			const result = await run('tool-call-payload-builder', { messages: '[{"role":"user","content":[{"type":"text","text":"hello"}]}]', tools, model: 'm' });
			assert.equal(JSON.parse(result.rows[0].value).tools[0].function.name, 'lookup');
		}],
		['JSONL validator reports empty physical records', async () => {
		const result = await run('jsonl-dataset-validator', { text: '{"a":1}\n\n{"b":2}\n' });
		assert.match(result.rows[1].value, /2: empty JSONL line/);
	}],
	['large vector calculations never emit non-finite values', async () => {
		await rejects('embedding-similarity', { vectorA: '1e308,1e308', vectorB: '1e308,1e308' });
	}],
	['transcript separators and terminal newline do not mutate content', async () => {
		const result = await run('transcript-to-chat-json', { text: 'User: hi\n\nAssistant: ok\n' });
		assert.deepEqual(JSON.parse(result.rows[0].value), [{ role: 'user', content: 'hi' }, { role: 'assistant', content: 'ok' }]);
	}],
	['batch splitter rejects blank records', async () => {
		await rejects('batch-prompt-splitter', { records: 'a\n\nb', batchSize: '2' });
	}],
	['eval JSONL copy payload is raw block content', async () => {
		const result = await run('eval-dataset-builder', { cases: '[{"input":"2+2","expected":"4"}]' });
		assert.equal(result.rows[0].block, true);
		assert.equal(result.rows[0].value, '{"input":"2+2","expected":"4"}');
	}],
	['strict OpenAPI and request headers reject malformed values', async () => {
		await rejects('openapi-endpoint-explorer', { spec: '{"openapi":"3.0.0x","paths":{}}' });
		await rejects('api-request-builder', { method: 'GET', url: 'https://example.test', headers: '{"X-Test":"a\\nb"}', body: '' });
	}],
	['common secret formats are redacted', async () => {
  const slackTokenFixture = ['xoxb', '000000000000', '000000000000', '000000000000', '000000000000'].join('-');
  const result = await run('secret-redactor', { text: `AWS=AKIAIOSFODNN7EXAMPLE slack=${slackTokenFixture}\n-----BEGIN PRIVATE KEY-----\nsecret\n-----END PRIVATE KEY-----` });
		assert.ok(!result.rows[0].value.includes('AKIAIOSFODNN7EXAMPLE'));
  assert.ok(!result.rows[0].value.includes(slackTokenFixture));
		assert.ok(!result.rows[0].value.includes('BEGIN PRIVATE KEY'));
	}],
	['flat CSV rejects nested values and malformed CSV quotes', async () => {
		await rejects('json-to-csv', { text: '[{"a":{"x":1}}]' });
		await rejects('csv-to-json', { text: 'a,b\n"x"oops,y' });
	}],
	['text utilities preserve safe boundaries', async () => {
		await rejects('slug-generator', { text: '---' });
		assert.equal((await run('sort-lines', { text: 'b\r\na\r\n' })).rows[0].value, 'a\r\nb\r\n');
		assert.equal((await run('whitespace-cleaner', { text: ' a  \r\n  b ' })).rows[0].value, 'a\nb');
	}],
	  ['Unicode inspector and SHA-256 accept whitespace and empty input', async () => {
			assert.match((await run('unicode-inspector', { text: ' ' })).rows[0].value, /U\+0020/);
			assert.equal((await run('sha256-hash', { text: '' })).rows[0].value, 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
		}],
		['audit edge cases reject unsafe or unsupported inputs clearly', async () => {
			await rejects('json-schema-validator', { schema: '{"$schema":"http://json-schema.org/draft-07/schema#","type":"string"}', instance: '"x"' });
			await rejects('api-request-builder', { method: 'GET', url: 'https://example.test', headers: '{"X\\nBad":"ok"}', body: '' });
			await rejects('response-json-extractor', { text: 'x'.repeat(1_000_001) });
			const pem = await run('secret-redactor', { text: '-----BEGIN PRIVATE KEY-----\nleaked material' });
			assert.ok(!pem.rows[0].value.includes('leaked material'));
			await rejects('prompt-dataset-cleaner', { jsonl: '{"n":9007199254740992}', deduplicate: 'true' });
			await rejects('chat-payload-converter', { messages: '[{"role":"user","content":"   "}]', direction: 'toAnthropic' });
		}],
		['audit converters preserve advertised structures', async () => {
			const html = await run('html-escape-unescape', { text: '&#x27;' });
			assert.equal(html.rows[1].value, "'");
			const email = await run('email-extractor', { text: '.lead@example.com valid@example.com' });
			assert.equal(email.rows[0].value, 'valid@example.com');
			const anthropic = await run('chat-payload-converter', { messages: '[{"role":"user","content":"Hi"}]', direction: 'toAnthropic' });
			assert.deepEqual(Object.keys(JSON.parse(anthropic.rows[0].value)).sort(), ['max_tokens', 'messages', 'model']);
			const ts = await run('json-schema-to-typescript', { text: '{"type":"object","properties":{"kind":{"enum":["a","b"]},"tags":{"type":"array","items":{"type":"string"}},"meta":{"type":"object","additionalProperties":{"type":"number"}}},"required":["kind"]}' });
			assert.match(ts.rows[0].value, /"a" \| "b"/);
			assert.match(ts.rows[0].value, /Array<string>/);
			assert.match(ts.rows[0].value, /\[key: string\]: number/);
		}],
		['JSON formatter bounds nesting without counting quoted brackets', async () => {
			const quoted = await run('json-formatter', { text: '{"text":"[[[ brackets ]]] and \\"quotes\\""}' });
			assert.match(quoted.rows[0].value, /brackets/);
			await rejects('json-formatter', { text: '['.repeat(257) + '0' + ']'.repeat(257) });
		}],
			['dataset cleaner accepts decimals but rejects unsafe integers', async () => {
				const result = await run('prompt-dataset-cleaner', { jsonl: '{"n":1.5}\n{"n":2}', deduplicate: 'false' });
				assert.equal(result.rows[0].value.split('\n').length, 2);
				await rejects('prompt-dataset-cleaner', { jsonl: '{"n":9007199254740992}', deduplicate: 'false' });
			}],
			['dataset cleaner directly normalizes, deduplicates and counts invalid JSONL rows', async () => {
				const result = await run('prompt-dataset-cleaner', { jsonl: '{"x":1}\nnot json\n{"x":1}', deduplicate: 'true' });
				assert.equal(result.rows[0].value, '{"x":1}');
				assert.equal(result.rows[1].value, 'input 3; output 1; invalid 1');
				await rejects('prompt-dataset-cleaner', { jsonl: 'not json', deduplicate: 'true' });
			}],
			['redactor masks AWS secret assignments and GitHub token prefixes', async () => {
				const secrets = ['verysecretvalue1234567890', 'gho_123456789012345678901234567890123456', 'github_pat_12345678901234567890123456789012345678901234567890'];
				const text = `AWS_SECRET_ACCESS_KEY=${secrets[0]} gho=${secrets[1]} pat=${secrets[2]}`;
				const output = (await run('secret-redactor', { text })).rows[0].value;
				for (const secret of secrets) assert.ok(!output.includes(secret), `leaked ${secret}`);
			}],
			['large finite vectors retain a finite stable mean', async () => {
				const result = await run('embedding-vector-inspector', { text: '1e308,1e308,1e308' });
				assert.equal(result.rows[4].value, '1e+308');
			}],
			['business-day dates support Gregorian years 0001 through 0099', async () => {
				const result = await run('business-days-calculator', { start: '0001-01-01', end: '0001-01-05' });
				assert.equal(result.rows[0].value, '5');
			}],
			['chat converter preserves system messages in both directions and rejects roles', async () => {
			const anthropic = await run('chat-payload-converter', { messages: '[{"role":"system","content":"Keep exact"},{"role":"user","content":"Hi"},{"role":"assistant","content":"Hello"}]', direction: 'toAnthropic' });
			const anthropicPayload = JSON.parse(anthropic.rows[0].value);
			assert.equal(anthropicPayload.system, 'Keep exact');
			assert.deepEqual(anthropicPayload.messages, [{ role: 'user', content: 'Hi' }, { role: 'assistant', content: 'Hello' }]);
			const openai = await run('chat-payload-converter', { messages: JSON.stringify({ system: 'Keep exact', messages: [{ role: 'user', content: 'Hi' }] }), direction: 'toOpenAI' });
			assert.deepEqual(JSON.parse(openai.rows[0].value), [{ role: 'system', content: 'Keep exact' }, { role: 'user', content: 'Hi' }]);
			await rejects('chat-payload-converter', { messages: '[{"role":"tool","content":"unsupported"}]', direction: 'toAnthropic' });
		}],
		['JSON Schema validation errors are localized in Arabic', async () => {
			const result = await run('json-schema-validator', { schema: '{"type":"object","required":["name"]}', instance: '{}' }, 'ar');
			assert.match(result.rows[0].value, /الخاصية المطلوبة/);
			assert.doesNotMatch(result.rows[0].value, /\bmust\b/);
		}],
		['MCP tool schema rejects a non-string description', async () => {
			await rejects('tool-schema-validator', { schema: '{"name":"lookup","description":7,"inputSchema":{"type":"object"}}' });
		}],
		['nullable array type union preserves its item type', async () => {
			const result = await run('json-schema-to-typescript', { text: '{"type":["array","null"],"items":{"type":"string"}}' });
			assert.match(result.rows[0].value, /Array<string> \| null/);
		}],
		['URL extraction preserves terminal path, query, and fragment punctuation', async () => {
			const result = await run('url-extractor', { text: 'https://example.test/path! https://example.test/search?q=x; https://example.test/#section?' });
			assert.deepEqual(result.rows[0].value.split('\n'), ['https://example.test/path!', 'https://example.test/search?q=x;', 'https://example.test/#section?']);
		}],
		['XML declaration must not follow leading whitespace', async () => {
			await rejects('xml-formatter', { text: '\n <?xml version="1.0"?><root/>' });
		}],
		['prompt token counter remains bounded and computes exact counts', async () => {
			assert.ok(await countPromptTokens('Hello world', 'o200k_base') > 0);
			await assert.rejects(() => countPromptTokens('x'.repeat(250001), 'o200k_base'));
		}],
		['Regex Tester summaries disclose both input caps in Arabic and English', async () => {
			assert.match(additionalToolTranslations.en['regex-tester.desc'], /256.*10,000/);
			assert.match(additionalToolTranslations.ar['regex-tester.desc'], /256.*10000/);
		}],
	];
let failed = 0;
for (const [name, test] of tests) {
  try { await test(); console.log(`PASS ${name}`); }
  catch (error) { failed++; console.error(`FAIL ${name}:`, error instanceof Error ? error.message : error); }
}
console.log(`${tests.length - failed}/${tests.length} regression fixtures passed`);
if (failed) process.exitCode = 1;
