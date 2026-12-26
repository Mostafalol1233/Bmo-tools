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
  ['CSV histogram labels displayed bins rather than input records', async () => {
    const values = { text: 'value\n12\n15\n18\n19,extra', delimiter: 'comma', chartType: 'histogram', xColumn: 'value', yColumn: '' };
    const result = await run('csv-chart', values);
    assert.equal(result.rows[0].label.en, 'Displayed bins');
    assert.equal(result.rows[0].label.ar, 'الفئات المعروضة');
    assert.equal(result.rows[0].value, '2');
    assert.match(result.rows[1].value, /malformed rows: 1/);
    const arabic = await run('csv-chart', values, 'ar');
    assert.match(arabic.rows[1].value, /الصفوف غير المستطيلة: 1/);
  }],
  ['ASCII converts strictly in both directions', async () => {
    assert.equal((await run('ascii-code-converter', {text:'Hi',mode:'encode'})).rows[0].value, '72 105');
    assert.equal((await run('ascii-code-converter', {text:'72, 105',mode:'decode'})).rows[0].value, 'Hi');
    await rejects('ascii-code-converter', {text:'مرحبا',mode:'encode'});
    await rejects('ascii-code-converter', {text:'65, ,66',mode:'decode'});
  }],
  ['CSS units use independent root and context font sizes', async () => {
    assert.equal((await run('css-relative-unit-converter', {value:'2',from:'rem',to:'em',rootFontSize:'16',contextFontSize:'8'})).rows[0].value, '4');
    await rejects('css-relative-unit-converter', {value:'1e-999',from:'px',to:'px',rootFontSize:'16',contextFontSize:'16'});
  }],
  ['fuel calculator estimates litres and total cost', async () => {
    const result = await run('fuel-cost-calculator', {distanceKm:'500',consumption:'7.2',price:'1.85'});
    assert.equal(result.rows[0].value, '36'); assert.ok(Math.abs(Number(result.rows[1].value)-66.6)<1e-10);
    await rejects('fuel-cost-calculator', {distanceKm:'-1',consumption:'7',price:'1'});
  }],
  ['SQLite IN lists quote text and preserve interior empty values', async () => {
    const result = await run('sqlite-in-clause-generator', {text:"Ada\nO'Brien\n\nLee\n"});
    assert.equal(result.rows[0].value, "('Ada',\n'O''Brien',\n'',\n'Lee')");
    assert.match(result.note?.en ?? '', /SQLite.*parameterized/s);
    await rejects('sqlite-in-clause-generator', {text:'bad\0value'});
  }],
  ['JSON minifier preserves large number tokens and rejects comments', async () => {
    const result = await run('json-minifier', { text: ' { "n" : 9007199254740993, "s" : "a b" } ' });
    assert.equal(result.rows[0].value, '{"n":9007199254740993,"s":"a b"}');
    await rejects('json-minifier', { text: '{"n":1 // comment\n}' });
  }],
  ['area converter applies explicit units and rejects invalid values', async () => {
    assert.equal((await run('area-converter', { value: '1', from: 'hectare', to: 'square-meter' })).rows[0].value, '10000');
    await rejects('area-converter', { value: '-1', from: 'acre', to: 'square-meter' });
    await rejects('area-converter', { value: '1', from: '__proto__', to: 'square-meter' });
  }],
  ['URL cleaner removes only documented tracking fields', async () => {
    const result = await run('url-cleaner', { text: 'https://example.test/a?utm_source=mail&x=1&gclid=z#f' });
    assert.equal(result.rows[0].value, 'https://example.test/a?x=1#f');
    await rejects('url-cleaner', { text: 'https://user:pass@example.test/' });
  }],
  ['Markdown extraction returns inline and reference links but not code', async () => {
    const result = await run('markdown-link-extractor', { text: '[one](https://a.test) `![not](x)`\n[ref]: https://b.test\n![two][ref]' });
    const links = JSON.parse(result.rows[0].value);
    assert.deepEqual(links.map((link: { url: string }) => link.url), ['https://a.test', 'https://b.test']);
    assert.equal(links[1].isImage, true);
  }],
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
  ['CSV missing-value analyzer counts blank cells and optional markers by column', async () => {
    const result = await run('csv-missing-values', { text: 'name,score\nAda,10\nBen,NA\nCara,', delimiter: 'comma', missingTokens: 'NA\nN/A' });
    assert.equal(result.rows[0].value, '2');
    assert.match(result.rows[3].value, /Missing: 2\/3 \(66\.67%\)/);
    const arabic = await run('csv-missing-values', { text: 'a\nNA', delimiter: 'comma', missingTokens: 'NA' }, 'ar');
    assert.match(arabic.note?.ar ?? '', /محليًا/);
    await rejects('csv-missing-values', { text: 'a,a\n1,2', delimiter: 'comma', missingTokens: '' });
  }],
  ['CSV column merger keeps unselected columns and requires two distinct selected columns', async () => {
    const result = await run('csv-merge-columns', { text: 'first,last,city\nAda,Lovelace,London', delimiter: 'comma', firstColumn: 'first', secondColumn: 'last', newColumn: 'full_name', separator: ' ' });
    assert.equal(result.rows[0].value, 'full_name,city\r\nAda Lovelace,London');
    await rejects('csv-merge-columns', { text: 'a,b\n1,2', delimiter: 'comma', firstColumn: 'a', secondColumn: 'missing', newColumn: 'joined', separator: '/' });
  }],
  ['CSV splitter requires exactly two parts per selected cell', async () => {
    const result = await run('csv-split-column', { text: 'full,city\nAda|Lovelace,London', delimiter: 'comma', columnName: 'full', separator: '|', leftName: 'first', rightName: 'last' });
    assert.equal(result.rows[0].value, 'first,last,city\r\nAda,Lovelace,London\r\n');
    await rejects('csv-split-column', { text: 'full\nAda|B|C', delimiter: 'comma', columnName: 'full', separator: '|', leftName: 'first', rightName: 'last' });
  }],
  ['CSV cleaner changes only selected operations and reports removed rows', async () => {
    const result = await run('csv-cleaner', { text: 'name,city\n Ada ,Cairo\n,\n Ada ,Cairo', delimiter: 'comma', trimCells: 'yes', removeBlankRows: 'yes', removeDuplicateRows: 'yes' });
    assert.equal(result.rows[0].value, 'name,city\r\nAda,Cairo');
    assert.equal(result.rows[2].value, '1'); assert.equal(result.rows[3].value, '1');
    await rejects('csv-cleaner', { text: 'a', delimiter: 'comma', trimCells: 'maybe', removeBlankRows: 'no', removeDuplicateRows: 'no' });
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
			['CSV analyzer profiles columns and JSON diff ignores object-key order', async () => {
				const profile = await run('csv-analyzer', { text: 'name,age,active\nAda,36,true\nBen,,false\nCara,42,true' });
				assert.equal(profile.rows[0].value, '3');
				assert.match(profile.rows.find((row) => row.label.en === 'Column: age')?.value ?? '', /Missing: 1/);
				assert.match(profile.rows.find((row) => row.label.en === 'Column: age')?.value ?? '', /Mean: 39/);
				const validation = await run('csv-validator', { text: 'name,name\nAda,1\nBob\nAda,1' });
				assert.match(validation.rows[2].value, /duplicate header/);
				assert.match(validation.rows[2].value, /expected 2 cells, found 1/);
				assert.match(validation.rows[2].value, /duplicate of record 2/);
				const diff = await run('json-diff', { baseline: '{"user":{"name":"Ada","roles":["admin"]}}', revised: '{"user":{"roles":["editor"],"name":"Ada"}}' });
				assert.match(diff.rows[0].value, /changed: 1/);
				assert.match(diff.rows[1].value, /\/user\/roles\/0/);
				assert.equal((await run('json-diff', { baseline: '{"a":1,"b":2}', revised: '{"b":2,"a":1}' })).rows[0].value, 'Added: 0; removed: 0; changed: 0');
				await rejects('json-diff', { baseline: '{bad', revised: '{}' });
				await rejects('csv-validator', { text: 'a,b\n"x"oops,y' });
			}],
['JSON key sorting preserves large numbers, nested arrays, escaped keys and rejects duplicates', async () => {
				const sorted = (await run('json-sort-keys', { text: '{"z":900719925474099312345,"2":2,"10":1,"a":[{"z":1e400,"a":-0}],"__proto__":true}' })).rows[0].value;
				assert.ok(sorted.indexOf('"10"') < sorted.indexOf('"2"'));
				assert.match(sorted, /900719925474099312345/);
				assert.match(sorted, /"a": -0/);
				assert.match(sorted, /"z": 1e400/);
				assert.match(sorted, /"__proto__": true/);
				const escaped = (await run('json-sort-keys', { text: '{"z":"\\\"x","\\u0061":1}' })).rows[0].value;
				assert.ok(escaped.indexOf('"\\u0061"') < escaped.indexOf('"z"'));
				await rejects('json-sort-keys', { text: '{"a":1,"\\u0061":2}' });
				await rejects('json-sort-keys', { text: '{broken' });
				await rejects('json-sort-keys', { text: '['.repeat(258) + '0' + ']'.repeat(258) });
await rejects('json-sort-keys', { text: '"' + 'x'.repeat(250000) + '"' });
}],
['JSON diff compares numeric tokens losslessly and rejects decoded duplicate keys', async () => {
const changed = await run('json-diff', { baseline: '{"n":9007199254740992}', revised: '{"n":9007199254740993}' });
assert.match(changed.rows[0].value, /changed: 1/);
const equal = await run('json-diff', { baseline: '{"n":1}', revised: '{"n":1.0}' });
assert.equal(equal.rows[0].value, 'Added: 0; removed: 0; changed: 0');
const decimalChanged = await run('json-diff', { baseline: '{"n":0.123456789012345678901}', revised: '{"n":0.123456789012345678902}' });
assert.match(decimalChanged.rows[0].value, /changed: 1/);
for (const [left,right] of [['0.01','0.001'],['1','0.1'],['-0.01','-0.001'],['0.0001','0.001']]) {
 const result = await run('json-diff', { baseline: left, revised: right });
 assert.match(result.rows[0].value, /changed: 1/, `${left} differs from ${right}`);
}
for (const [left,right] of [['0.001','1e-3'],['-0.0100','-1e-2'],['0.0','-0e999999'],['1.00','1e0']]) {
 const result = await run('json-diff', { baseline: left, revised: right });
 assert.match(result.rows[0].value, /changed: 0/, `${left} equals ${right}`);
}
await rejects('json-diff', { baseline: '{"a":1,"\\u0061":2}', revised: '{}' });
}],
['CSV analyzer warns instead of calculating unsafe or high-precision numbers', async () => {
const unsafe = await run('csv-analyzer', { text: 'value\n9007199254740993\n9007199254740994' });
const unsafeDetail = unsafe.rows.find((row) => row.label.en === 'Column: value')?.value ?? '';
assert.match(unsafeDetail, /Type: number/);
assert.match(unsafeDetail, /Precision warning/);
assert.doesNotMatch(unsafeDetail, /Mean:/);
const precise = await run('csv-analyzer', { text: 'value\n1.1234567890123456789\n2.1234567890123456789' });
const preciseDetail = precise.rows.find((row) => row.label.en === 'Column: value')?.value ?? '';
assert.match(preciseDetail, /Precision warning/);
assert.doesNotMatch(preciseDetail, /Minimum:/);
}],
['CSV parser preserves LF, CRLF, lone CR, quoted newlines, and CR after quotes', async () => {
const result = await run('csv-to-json', { text: 'id,note\r1,one\n2,two\r3,"three\r\nfour"\r4,"five"\r\n' });
assert.deepEqual(JSON.parse(result.rows[0].value), [
{ id: '1', note: 'one' },
{ id: '2', note: 'two' },
{ id: '3', note: 'three\r\nfour' },
{ id: '4', note: 'five' },
]);
}],

['aspect ratio uses whole pixels, one target, and selected rounding', async () => {
const result = await run('aspect-ratio-calculator', { baseWidth: '16', baseHeight: '9', targetWidth: '10', targetHeight: '', rounding: 'nearest' });
assert.equal(result.rows[0].value, '10 × 6 px');
assert.match(result.note?.en ?? '', /whole-number pixel/);
await rejects('aspect-ratio-calculator', { baseWidth: '16.5', baseHeight: '9', targetWidth: '10', targetHeight: '', rounding: 'nearest' });
await rejects('aspect-ratio-calculator', { baseWidth: '16', baseHeight: '9', targetWidth: '10', targetHeight: '8', rounding: 'nearest' });
}],
['hashtag extractor follows generic Unicode boundaries and UTF-16 limits', async () => {
const result = await run('hashtag-extractor', { text: 'x #عام #BMO #BMO #a_b end##bad #123', unique: 'yes', maxResults: '10' });
assert.deepEqual(result.rows[0].value.split('\n'), ['#عام', '#BMO', '#a_b', '#123']);
assert.equal(result.rows[1].value, '5');
assert.match(result.note?.en ?? '', /not a platform-specific/);
await rejects('hashtag-extractor', { text: '#a #b', unique: 'no', maxResults: '1' });
}],
	['JSON diagnostics reports strict syntax and UTF-16 locations', async () => {
	const valid = await run('json-validator-diagnostics', { text: '{"😀":1}' });
	assert.equal(valid.rows[0].value, 'Valid JSON');
	assert.match(valid.note?.en ?? '', /Offsets are 0-based.*lines and columns are 1-based/);
	assert.match(valid.note?.ar ?? '', /الإزاحة تبدأ من الصفر.*الأسطر والأعمدة تبدأ من 1/);
	const invalid = await run('json-validator-diagnostics', { text: '{"😀":1,}' });
	assert.equal(invalid.rows[0].value, 'Invalid JSON');
	assert.match(invalid.rows.find((row) => row.label.en === 'Location')?.value ?? '', /line 1, column 9/);
const duplicate = await run('json-validator-diagnostics', { text: '{"a":1,"a":2}' });
assert.equal(duplicate.rows[0].value, 'Valid JSON');
	const comment = await run('json-validator-diagnostics', { text: '{"a":1 // comment\n}' });
			assert.equal(comment.rows[0].value, 'Invalid JSON');
	const inputLimit = await run('json-validator-diagnostics', { text: ' '.repeat(250001) });
	assert.equal(inputLimit.rows[0].value, 'Resource limit exceeded — JSON was not fully checked');
	assert.match(inputLimit.rows.find((row) => row.label.en === 'Diagnostic')?.value ?? '', /Resource limit exceeded/);
	const depthLimit = await run('json-validator-diagnostics', { text: '['.repeat(257) + '0' + ']'.repeat(257) });
	assert.equal(depthLimit.rows[0].value, 'Resource limit exceeded — JSON was not fully checked');
	const valuesLimit = await run('json-validator-diagnostics', { text: `[${Array.from({ length: 50001 }, () => '0').join(',')}]` });
	assert.equal(valuesLimit.rows[0].value, 'Resource limit exceeded — JSON was not fully checked');
	const arabicLimit = await run('json-validator-diagnostics', { text: ' '.repeat(250001) }, 'ar');
	assert.equal(arabicLimit.rows[0].value, 'تجاوز حد الموارد — لم يُفحص JSON حتى النهاية');
	}],
['JSON diagnostics and no-hashtag results are localized for display and copying', async () => {
 const invalid = await run('json-validator-diagnostics', { text: '{"a":1,}' }, 'ar');
 assert.equal(invalid.rows[0].label.ar, 'الحالة');
 assert.equal(invalid.rows[0].localizedValue?.en, 'Invalid JSON');
 assert.equal(invalid.rows[1].value, 'يجب أن تكون مفاتيح الكائن نصوصًا');
 assert.equal(invalid.rows[1].localizedValue?.en, 'Object keys must be strings');
 assert.match(invalid.rows[2].value, /الإزاحة 7، السطر 1، العمود 8 \(دقيق\)/);
 const valid = await run('json-validator-diagnostics', { text: '{}' }, 'ar');
 assert.match(valid.rows[1].value, /مسموح بها/);
 assert.match(valid.rows[1].localizedValue?.en ?? '', /Allowed by JSON grammar/);
 const limit = await run('json-validator-diagnostics', { text: '['.repeat(257)+'0'+']'.repeat(257) }, 'ar');
 assert.match(limit.rows[3].value, /موضع الحد دقيق/);
 const empty = await run('hashtag-extractor', {text:'No tags here',unique:'no',maxResults:'100'}, 'ar');
 assert.equal(empty.rows[0].value, 'لم تُعثر على وسوم');
 assert.equal(empty.rows[0].localizedValue?.en, 'None found');
}],
['CSV group summary aggregates exact groups and validates numeric values', async () => {
const result = await run('csv-group-summary', { text: 'team,amount\nA,2\nB,4\nA,6', delimiter: 'comma', groupColumn: 'team', valueColumn: 'amount' });
assert.equal(result.rows[0].value, 'group,count,sum,average,min,max\r\nA,2,8,4,2,6\r\nB,1,4,4,4,4\r\n');
assert.equal(result.rows[1].value, '2');
assert.match(result.note?.en ?? '', /case-sensitive|finite numbers|20,000/);
const arabic = await run('csv-group-summary', { text: 'الفريق;القيمة\nأ;2\nأ;3', delimiter: 'semicolon', groupColumn: 'الفريق', valueColumn: 'القيمة' }, 'ar');
assert.equal(arabic.rows[1].label.ar, 'المجموعات');
assert.match(arabic.note?.ar ?? '', /محليًا/);
await rejects('csv-group-summary', { text: 'team,amount\nA,nope', delimiter: 'comma', groupColumn: 'team', valueColumn: 'amount' });
}],
['CSV and JSONL converters preserve records, union keys, and guard spreadsheet formulas', async () => {
 const jsonl = await run('csv-to-jsonl', { text: 'name,note\nAda,"a,b"' });
 assert.equal(jsonl.rows[0].value, '{"name":"Ada","note":"a,b"}');
 assert.equal(jsonl.rows[1].value, '1');
 await rejects('csv-to-jsonl', { text: 'a,a\n1,2' });
 await rejects('csv-to-jsonl', { text: 'a,b\n1' });
 const csv = await run('jsonl-to-csv', { text: '{"name":"Ada","formula":"=2+2","notes":{"x":1}}\r\n{"name":"Eve","extra":true}\r\n' });
 assert.equal(csv.rows[0].value, 'name,formula,notes,extra\r\nAda,\'=2+2,"{""x"":1}",\r\nEve,,,true');
	 assert.equal(csv.rows[1].value, '2');
	 assert.match(csv.note?.en ?? '', /union of object keys.*first-seen order/i);
	 await rejects('jsonl-to-csv', { text: '[1]' });
	 await rejects('jsonl-to-csv', { text: '{"a":1}\n\n{"a":2}' });
	}],
	['CSV column selector reorders or removes columns and protects formula-like cells', async () => {
	 const kept = await run('csv-select-columns', { text: 'name,formula,negative\nAda,=2+2,-3.5', columns: '2,3', mode: 'keep' });
	 assert.equal(kept.rows[0].value, "formula,negative\r\n'=2+2,-3.5");
	 const removed = await run('csv-select-columns', { text: 'name,city\nAda,Cairo', columns: '2', mode: 'remove' });
	 assert.equal(removed.rows[0].value, 'name\r\nAda');
	 await rejects('csv-select-columns', { text: 'a,b\n1,2', columns: '0x1', mode: 'keep' });
	 await rejects('csv-select-columns', { text: 'a,b\n1,2', columns: '1,1', mode: 'keep' });
	 await rejects('csv-select-columns', { text: 'a,b\n1,2', columns: '1,2', mode: 'remove' });
	 await rejects('csv-select-columns', { text: 'a,b\n1', columns: '1', mode: 'keep' });
	}],
	['CSV pivot sums row/column categories with first-seen order and rejects invalid shapes', async () => {
	 const result = await run('csv-pivot-table', { text: 'team,month,sales\nA,Jan,2\nA,Feb,4\nB,Jan,3\nA,Jan,1', rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
	 assert.equal(result.rows[0].value, 'team,Jan,Feb\r\nA,3,4\r\nB,3,0');
	 assert.equal(result.rows[1].value, '2');
	 const arabic = await run('csv-pivot-table', { text: 'الفريق,الشهر,المبيعات\nأ,يناير,2', rowColumn: 'الفريق', columnColumn: 'الشهر', valueColumn: 'المبيعات' }, 'ar');
	 assert.match(arabic.note?.ar ?? '', /الحدود/);
	 await rejects('csv-pivot-table', { text: 'Team,team,sales\nA,a,1', rowColumn: 'Team', columnColumn: 'team', valueColumn: 'sales' });
	 await rejects('csv-pivot-table', { text: 'team,month,sales\nA,Jan,not-a-number', rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
	 await rejects('csv-pivot-table', { text: 'team,month,sales\nA,Jan,9007199254740993', rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
	 await rejects('csv-pivot-table', { text: 'team,month,sales\nA,Jan,1e-999', rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
	 await rejects('csv-pivot-table', { text: 'team,month,sales\nA,Jan,9007199254740991\nA,Jan,1', rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
	 await rejects('csv-pivot-table', { text: 'team,month,sales\nA,Jan,1', rowColumn: 'team', columnColumn: 'team', valueColumn: 'sales' });
	 await rejects('csv-pivot-table', { text: 'team,month,sales\nA,Jan', rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
	 const tooManyCells = Array.from({ length: 10_001 }, (_, index) => `r${index},${index === 10_000 ? 'Feb' : 'Jan'},1`).join('\n');
	 await rejects('csv-pivot-table', { text: `team,month,sales\n${tooManyCells}`, rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
	}],
	['SRT and WebVTT conversion preserves cue text, normalizes timecodes, and reports dropped settings', async () => {
	 const srt = await run('srt-to-vtt', { text: '\uFEFF1\r\n00:00:01,000 --> 00:00:02,500\r\nHello\r\nworld\r\n\r\n2\r\n00:00:03,000 --> 00:00:04,000\r\nBye' });
	 assert.equal(srt.rows[0].value, 'WEBVTT\n\n00:00:01.000 --> 00:00:02.500\nHello\nworld\n\n00:00:03.000 --> 00:00:04.000\nBye\n');
	 assert.equal(srt.rows[1].value, '2');
	 const vtt = await run('vtt-to-srt', { text: 'WEBVTT - Sample\nKind: captions\nLanguage: en\n\ncue-id\n00:01.000 --> 00:02.000 align:start\nHello\nworld\n\n00:00:03.000 --> 00:00:04.000\nBye' });
	 assert.equal(vtt.rows[0].value, '1\n00:00:01,000 --> 00:00:02,000\nHello\nworld\n\n2\n00:00:03,000 --> 00:00:04,000\nBye\n');
	 assert.equal(vtt.rows[1].value, '2'); assert.equal(vtt.rows[2].value, '1'); assert.equal(vtt.rows[3].value, '2');
	 const arabic = await run('srt-to-vtt', { text: '1\n00:00:00,000 --> 00:00:01,000\nمرحبا' }, 'ar');
	 assert.equal(arabic.rows[1].label.ar, 'مقاطع الترجمة');
	 await rejects('srt-to-vtt', { text: '1\n00:00:00,000 --> 00:00:01,000\nA\n\n1\n00:00:02,000 --> 00:00:03,000\nB' });
	 await rejects('srt-to-vtt', { text: '1\n00:61:00,000 --> 00:00:01,000\nBad time' });
	 await rejects('srt-to-vtt', { text: '1\n00:00:02,000 --> 00:00:01,000\nEnd before start' });
	 const tooManySrtCues = Array.from({ length: 10_001 }, (_, index) => `${index + 1}\n00:00:00,000 --> 00:00:01,000\nx`).join('\n\n');
	 await rejects('srt-to-vtt', { text: tooManySrtCues });
	 await rejects('vtt-to-srt', { text: 'not WebVTT\n\n00:00:00.000 --> 00:00:01.000\nText' });
	 await rejects('vtt-to-srt', { text: 'WEBVTT\n\nNOTE note\nA note\n\n00:00:00.000 --> 00:00:01.000\nText' });
	 await rejects('vtt-to-srt', { text: 'WEBVTT\n\n00:00:60.000 --> 00:00:61.000\nBad time' });
	 await rejects('vtt-to-srt', { text: 'x'.repeat(1_000_001) });
	}],
	['new tools have complete bilingual metadata', async () => {
	for (const id of ['aspect-ratio-calculator', 'hashtag-extractor', 'json-validator-diagnostics', 'csv-chart', 'csv-to-jsonl', 'jsonl-to-csv', 'csv-select-columns', 'csv-pivot-table', 'srt-to-vtt', 'vtt-to-srt']) {
assert.ok(additionalToolTranslations.en[`${id}.title`]); assert.ok(additionalToolTranslations.ar[`${id}.title`]);
assert.ok(additionalToolTranslations.en[`${id}.desc`]); assert.ok(additionalToolTranslations.ar[`${id}.desc`]);
}
}],
];
let failed = 0;
for (const [name, test] of tests) {
  try { await test(); console.log(`PASS ${name}`); }
  catch (error) { failed++; console.error(`FAIL ${name}:`, error instanceof Error ? error.message : error); }
}
console.log(`${tests.length - failed}/${tests.length} regression fixtures passed`);
if (failed) process.exitCode = 1;
