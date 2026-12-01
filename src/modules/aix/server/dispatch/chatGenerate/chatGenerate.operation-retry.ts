<<<<<<< HEAD
import { upstreamRetryBackoffMs, upstreamRetryProfile } from '~/server/trpc/trpc.fetchers.retrier';
import { delayOrAbort } from '~/common/util/abortUtils';
=======
import { abortableDelay } from '~/server/wire';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

import type { AixWire_Particles } from '../../api/aix.wiretypes';

import type { AixDebugObject } from './chatGenerate.debug';
<<<<<<< HEAD
import type { ChatGenerateDispatch, ChatGenerateParseContext } from './chatGenerate.dispatch';
import { DispatchContinuationSignal } from './chatGenerate.continuation';
import { executeChatGenerateDispatch } from './chatGenerate.executor';
import { heartbeatsWhileAwaiting } from '../heartbeatsWhileAwaiting';
=======
import type { ChatGenerateDispatch } from './chatGenerate.dispatch';
import { DispatchContinuationSignal } from './chatGenerate.continuation';
import { executeChatGenerateDispatch } from './chatGenerate.executor';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d


// configuration
const AIX_DISABLE_OPERATION_RETRY = false;
const AIX_DEBUG_OPERATION_RETRY = true; // prints the execution retries


// --- Operation Retry Signal, throw this from any Parser to get the whole operation retried ---

/**
 * Signal thrown by parsers when a retryable error occurs mid-stream (e.g., Anthropic overloaded_error).
 * Caught by the operation-level retrier, which resets particles and retries the entire dispatch.
 */
export class OperationRetrySignal extends Error {
  override readonly name = 'OperationRetrySignal';

  readonly reason: string;
  readonly causeHttp?: number;
  readonly causeConn?: string;

  constructor(reason: string, options?: { causeHttp?: number; causeConn?: string }) {
    super(reason); // keep message as reason for Error compatibility
    this.reason = reason;
    this.causeHttp = options?.causeHttp;
    this.causeConn = options?.causeConn;
    Object.setPrototypeOf(this, OperationRetrySignal.prototype);
  }
}


// --- Operation-level Retrier ---

/**
 * Wraps executeChatGenerateDispatch with operation-level retry for mid-stream errors.
 * Retries entire operation when OperationRetrySignal is thrown (e.g., Anthropic overloaded_error).
<<<<<<< HEAD
 *
 * The attempt budget depends on the class of the error (see RETRY_PROFILES), which is only
 * known when the parser classifies it: hence parsers ask `hasRetriesForHttpStatus(causeHttp)` before throwing, and otherwise
 * surface the error themselves, with their own wording and log level.
=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
 */
export async function* executeChatGenerateWithOperationRetry(
  dispatchCreatorFn: () => Promise<ChatGenerateDispatch>,
  abortSignal: AbortSignal,
  _d: AixDebugObject,
): AsyncGenerator<AixWire_Particles.ChatGenerateOp, void> {

<<<<<<< HEAD
  let attemptNumber = 1;
  const maxAttemptsFor = (causeHttp?: number) => AIX_DISABLE_OPERATION_RETRY ? 1 : upstreamRetryProfile(causeHttp).maxAttempts;
  const parseContext: ChatGenerateParseContext = {
    hasRetriesForHttpStatus: (causeHttp) => attemptNumber < maxAttemptsFor(causeHttp),
  };
=======
  const maxAttempts = AIX_DISABLE_OPERATION_RETRY ? 1 : 4; // 1 = no retries (just immediate attempt), 4 = initial + 3 retries
  let attemptNumber = 1;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

  while (true) {
    try {

<<<<<<< HEAD
      yield* executeChatGenerateDispatch(dispatchCreatorFn, abortSignal, _d, parseContext);
=======
      yield* executeChatGenerateDispatch(dispatchCreatorFn, abortSignal, _d, {
        retriesAvailable: attemptNumber < maxAttempts,
      });
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

      // success: log if we had retries before
      if (AIX_DEBUG_OPERATION_RETRY && attemptNumber > 1)
        console.log(`[operation.retrier] ✅ Success after ${attemptNumber} attempts`);

      return;
    } catch (error: any) {

      // CSF - pass through CSF AbortErrors (not needed, we do it client-side, aka outer-loop)
      // if (error instanceof DOMException && error.name === 'AbortError')
      //   throw error; // expected abort - pass through to be handled by parent loop and converted to terminating particle

      // Pass through continuation signals silently to the outer wrapper
      if (error instanceof DispatchContinuationSignal) throw error; // expected: outer loop will continue generation

      // Only OperationRetrySignal is handled here. All other errors are unexpected.
      if (!(error instanceof OperationRetrySignal)) {
        if (AIX_DEBUG_OPERATION_RETRY)
          console.warn(`[operation.retrier] ⚠️ Unexpected error type (expected OperationRetrySignal): ${error?.name || 'unknown'}`);
        throw error; // unexpected: executeChatGenerate shall convert exceptions to yielded particles
      }

<<<<<<< HEAD
      // sanity: exhausted attempts - must be a Parser error - as it shall have not thrown in this case (hasRetriesForHttpStatus was false)
      const profile = upstreamRetryProfile(error.causeHttp);
      const maxAttempts = maxAttemptsFor(error.causeHttp);
=======
      // sanity: exhausted attempts - must be a Parser error - as it shall have not thrown in this case
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
      if (attemptNumber >= maxAttempts) {
        if (AIX_DEBUG_OPERATION_RETRY)
          console.warn(`[operation.retrier] ⚠️ Retry error on final attempt (parser bug?) - ${error?.message || error}`);
        throw error; // out of attempts
      }

<<<<<<< HEAD
      // retry: backoff per profile, jittered (see RETRY_PROFILES)
      const delayMs = upstreamRetryBackoffMs(profile, attemptNumber);
      if (AIX_DEBUG_OPERATION_RETRY)
        console.log(`[operation.retrier] 🔄 Retrying after ${delayMs}ms (attempt ${attemptNumber}/${maxAttempts - 1}, http ${error.causeHttp ?? '-'}): ${error?.message || error}`);
=======
      // retry: backoff: 1s, 2s, 4s (capped at 10s)
      const delayMs = Math.min(1000 * Math.pow(2, attemptNumber - 1), 10000);
      if (AIX_DEBUG_OPERATION_RETRY)
        console.log(`[operation.retrier] 🔄 Retrying after ${delayMs}ms (attempt ${attemptNumber}/${maxAttempts - 1}): ${error?.message || error}`);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

      attemptNumber++;

      // -> retry-server-operation - parent loop of retry-server-dispatch
      yield {
        cg: 'aix-retry-reset', rScope: 'srv-op',
        rClearStrategy: 'since-checkpoint', // clear current-attempt content while preserving prior continuation turns
<<<<<<< HEAD
        reason: profile.label, // calm and short for the user; the vendor text is in the server log above, and in the final error if retries run out
=======
        reason: error.reason || error.message || 'retrying operation',
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        attempt: attemptNumber, maxAttempts: maxAttempts, delayMs: delayMs,
        ...(error.causeHttp ? { causeHttp: error.causeHttp } : undefined),
        ...(error.causeConn ? { causeConn: error.causeConn } : undefined),
      };

      // If aborted during delay, let next attempt detect it and create proper terminating particle
      // (throwing here would bypass executor's particle-based messaging contract)
<<<<<<< HEAD
      // Heartbeats keep the intake stream alive through the longer waits.
      yield* heartbeatsWhileAwaiting(delayOrAbort(delayMs, abortSignal));
=======
      await abortableDelay(delayMs, abortSignal);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

      // -> loop continues for next attempt
    }
  }
}
