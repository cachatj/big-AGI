/**
 * Resolved Access types for the batch transcription adapters.
 *
 * "Resolved" means the `DCredentialsLLMSService` indirection from the store
 * has been dereferenced: Access only carries concrete apiKey/apiHost/apiOrgId
 * values. `asrxTranscribeBatch` builds these from `DASRxEngine.credentials`
 * before dispatching to a vendor adapter.
 *
 * Plain TypeScript types - no Zod. All ASRx transcription runs client-side
 * (CSF) today, so runtime validation would be redundant. If we ever add a
 * server-side endpoint, add Zod schemas alongside these types at that point.
 */


<<<<<<< HEAD
export type ASRxAccess = ASRxAccess_Deepgram | ASRxAccess_Gemini | ASRxAccess_OpenAI;
=======
export type ASRxAccess = ASRxAccess_Deepgram | ASRxAccess_OpenAI;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

export interface ASRxAccess_Deepgram {
  dialect: 'deepgram';
  apiKey: string;
  apiHost?: string;   // defaults to api.deepgram.com
}

<<<<<<< HEAD
export interface ASRxAccess_Gemini {
  dialect: 'gemini';
  apiKey?: string;    // required (geminiAccess throws when empty); comma-separated multi-key supported, one pinned per run
  apiHost?: string;   // defaults to generativelanguage.googleapis.com (inside geminiAccess)
}

=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
export interface ASRxAccess_OpenAI {
  dialect: 'openai';
  apiKey?: string;    // required for hosted openai.com; optional for compat proxies
  apiHost?: string;   // defaults to api.openai.com
  apiOrgId?: string;
}
