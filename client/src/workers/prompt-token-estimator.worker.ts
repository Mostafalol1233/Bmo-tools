import { countPromptTokens } from '../lib/prompt-token-estimator';

type WorkerRequest = { text: string; encoding: string };
type WorkerResponse = { count: number } | { error: string };

const workerScope = self as unknown as {
  onmessage: ((event: MessageEvent<WorkerRequest>) => void) | null;
  postMessage: (message: WorkerResponse) => void;
};

workerScope.onmessage = async (event) => {
  try {
    const count = await countPromptTokens(event.data.text, event.data.encoding);
    workerScope.postMessage({ count });
  } catch (error) {
    workerScope.postMessage({
      error: error instanceof Error
        ? error.message
        : 'Could not process this input / تعذرت معالجة هذا الإدخال',
    });
  }
};
