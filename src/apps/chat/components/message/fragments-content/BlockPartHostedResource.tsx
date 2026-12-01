import * as React from 'react';
import TimeAgo from 'react-timeago';
import { useQuery } from '@tanstack/react-query';

<<<<<<< HEAD
import { Checkbox, IconButton, ListItemDecorator, MenuItem, Sheet, Typography } from '@mui/joy';
import AttachFileRoundedIcon from '@mui/icons-material/AttachFileRounded';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
=======
import { Box, Checkbox, CircularProgress, Dropdown, IconButton, ListDivider, ListItemDecorator, Menu, MenuButton, MenuItem, Sheet, Typography } from '@mui/joy';
import AttachFileRoundedIcon from '@mui/icons-material/AttachFileRounded';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import DownloadIcon from '@mui/icons-material/Download';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import VerticalAlignBottomIcon from '@mui/icons-material/VerticalAlignBottom';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

import type { AnthropicAccessSchema } from '~/modules/llms/server/anthropic/anthropic.access';
import type { GeminiAccessSchema } from '~/modules/llms/server/gemini/gemini.access';
import type { OpenAIAccessSchema } from '~/modules/llms/server/openai/openai.access';
<<<<<<< HEAD
import { extractYoutubeVideoIDFromURL } from '~/modules/youtube/youtube.utils';
=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
import { geminiFileDelete, geminiFileDownloadBlob, geminiFileErrorIsGone, geminiFileGetMetadata } from '~/modules/llms/vendors/gemini/geminiFiles.client';

import type { ContentScaling } from '~/common/app.theme';
import { ConfirmationModal } from '~/common/components/modals/ConfirmationModal';
import { GoodTooltip } from '~/common/components/GoodTooltip';
import { apiAsync, apiQuery } from '~/common/util/trpc.client';
import { convert_Base64_To_UInt8Array } from '~/common/util/blobUtils';
<<<<<<< HEAD
import { createHostedResourceContentFragment, createTextContentFragment, DMessageContentFragment, DMessageFragmentId, DMessageHostedResourcePart } from '~/common/stores/chat/chat.fragments';
=======
import { createTextContentFragment, DMessageContentFragment, DMessageFragmentId, DMessageHostedResourcePart } from '~/common/stores/chat/chat.fragments';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
import { copyBlobPromiseToClipboard, copyToClipboard } from '~/common/util/clipboardUtils';
import { downloadBlob } from '~/common/util/downloadUtils';
import { videoPlayObjectUrl } from '~/common/util/video/videoPlayManaged';
import { humanReadableBytes } from '~/common/util/textUtils';
<<<<<<< HEAD
import { guessMimeTypeFromFilename, mimeTypeIsPlainText, mimeTypeIsSupportedImage } from '~/common/attachment-drafts/attachment.mimetypes';
=======
import { mimeTypeIsPlainText, mimeTypeIsSupportedImage, reverseLookupMimeType } from '~/common/attachment-drafts/attachment.mimetypes';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
import { useAIPreferencesStore } from '~/common/stores/store-ai';
import { useLlmServiceAccess } from '~/common/stores/llms/hooks/useLlmServiceAccess';
import { useOverlayComponents } from '~/common/layout/overlays/useOverlayComponents';

<<<<<<< HEAD
import { useHostedLinkRegister } from '~/modules/blocks/markdown/HostedLinksContext';

import { HostedFileChip, HostedFileChipBusy, HostedFileChipButton } from './HostedFileChip';

=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

// -- react-query enrichers - stable select functions --

function _enrichMetadataWithMimeFlags<T extends { mime_type: string }>(meta: T) {
  return {
    ...meta,
    mimeIsText: mimeTypeIsPlainText(meta.mime_type),
    mimeIsImage: mimeTypeIsSupportedImage(meta.mime_type),
  };
}

<<<<<<< HEAD
// The download routes pass the provider's content-type through, 'application/octet-stream' when absent. OpenAI's
// container files endpoint sends no content-type at all (only a content-disposition with the filename), so a generic
// header defers to the filename extension, while a specific header wins over it. Parameters ('; charset=utf-8') are
// dropped: the lookup tables key on the bare type.
function _resolveDownloadedMimeType(httpMimeType: string, filename: string): string {
  const headerMimeType = httpMimeType.split(';')[0].trim().toLowerCase();
  if (headerMimeType && headerMimeType !== 'application/octet-stream') return headerMimeType;
  return guessMimeTypeFromFilename(filename) || 'application/octet-stream';
}

type TDownloadedFile = { base64Data: string; mimeType: string };

function _base64ResponseToBlob({ base64Data, mimeType: httpMimeType }: TDownloadedFile, filename: string) {
  const bytes = convert_Base64_To_UInt8Array(base64Data, 'hosted-resource-ant-file');
  const mimeType = _resolveDownloadedMimeType(httpMimeType, filename);
  return {
    blob: new Blob([bytes], { type: mimeType }),
    mimeType,
    mimeIsText: mimeTypeIsPlainText(mimeType),
    mimeIsImage: mimeTypeIsSupportedImage(mimeType),
  };
}


// tRPC client error for an upstream 404: the provider no longer has the file (deleted, or its container expired)
function _errorIsNotFound(error: unknown): boolean {
  const data = (error as any)?.data;
  return !!data && (data.httpStatus === 404 || data.aixFHttpStatus === 404);
=======
function _base64ResponseToBlob({ base64Data, mimeType }: { base64Data: string; mimeType: string }) {
  const bytes = convert_Base64_To_UInt8Array(base64Data, 'hosted-resource-ant-file');
  return {
    blob: new Blob([bytes], { type: mimeType }),
    httpMimeType: mimeType,
    httpMimeIsText: mimeTypeIsPlainText(mimeType),
    httpMimeIsImage: mimeTypeIsSupportedImage(mimeType),
  };
}

// OpenAI container files have no pre-download metadata, so we gate the chip's "Embed" on the citation filename's
// extension: reverse-lookup the mime, then reuse mimeTypeIsPlainText (so binary like pdf/xlsx/png stays download-only).
// The real downloaded content-type is checked again as a backstop in handleInline.
function _filenameLooksTextual(filename: string): boolean {
  const dot = filename.lastIndexOf('.');
  if (dot < 0) return false;
  const mimeType = reverseLookupMimeType(filename.slice(dot + 1).toLowerCase());
  return !!mimeType && mimeTypeIsPlainText(mimeType);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
}


function AnthropicFileChip(props: {
  access: AnthropicAccessSchema,
  fileId: string,
  contentScaling: ContentScaling,
  onFragmentDelete?: () => void,
  onFragmentReplace?: (newFragment: DMessageContentFragment) => void,
}) {

  // state
<<<<<<< HEAD
  const [busy, setBusy] = React.useState<HostedFileChipBusy>(false);
=======
  const [busy, setBusy] = React.useState<false | 'download' | 'copy' | 'delete' | 'inline'>(false);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  const [actionError, setActionError] = React.useState<string | null>(null);
  const { showPromisedOverlay } = useOverlayComponents();

  // props
  const { access, fileId, onFragmentDelete, onFragmentReplace } = props;

  // external state
  const autoEmbedEnabled = useAIPreferencesStore(state => state.vndAntInlineFiles !== 'off');
  const { data: metadata, isLoading: metaLoading, error: metaError } = apiQuery.llmAnthropic.fileApiGetMetadata.useQuery({ access, fileId }, {
    staleTime: Infinity,
    select: _enrichMetadataWithMimeFlags,
  });
<<<<<<< HEAD
  const fileName = metadata?.filename || fileId;
  const selectFileBlob = React.useCallback((response: TDownloadedFile) => _base64ResponseToBlob(response, fileName), [fileName]);
  const { data: fileContent, refetch: refetchFileContent } = apiQuery.llmAnthropic.fileApiDownload.useQuery({ access, fileId }, {
    enabled: false, // on-demand only
    select: selectFileBlob,
=======
  const { data: fileContent, refetch: refetchFileContent } = apiQuery.llmAnthropic.fileApiDownload.useQuery({ access, fileId }, {
    enabled: false, // on-demand only
    select: _base64ResponseToBlob,
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  });


  // derive display info from typed metadata
<<<<<<< HEAD
=======
  const fileName = metadata?.filename || fileId;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  const displayName = fileName.length > 40 ? fileName.slice(0, 20) + '...' + fileName.slice(-15) : fileName;


  // handlers

  const handleDownload = React.useCallback(async () => {
    setBusy('download');
    setActionError(null);
    try {
      const data = fileContent || (await refetchFileContent({ cancelRefetch: false, throwOnError: true })).data;
      data && downloadBlob(data.blob, fileName);
    } catch (error: any) {
      setActionError(error?.message || 'Download failed');
    } finally {
      setBusy(false);
    }
  }, [fileContent, refetchFileContent, fileName]);

  const handleCopy = React.useCallback(async () => {
    setBusy('copy');
    setActionError(null);
    try {
      const data = fileContent || (await refetchFileContent({ cancelRefetch: false, throwOnError: true })).data;
      if (!data) return;
<<<<<<< HEAD
      if (data.mimeIsText)
        copyToClipboard(await data.blob.text(), fileName);
      else if (data.mimeIsImage)
        await copyBlobPromiseToClipboard(data.mimeType, Promise.resolve(data.blob), fileName);
      else
        setActionError('Cannot copy this file type');
=======
      if (data.httpMimeIsText)
        copyToClipboard(await data.blob.text(), fileName);
      else
        copyBlobPromiseToClipboard(data.httpMimeType, Promise.resolve(data.blob), fileName);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
    } catch (error: any) {
      setActionError(error?.message || 'Copy failed');
    } finally {
      setBusy(false);
    }
  }, [fileContent, refetchFileContent, fileName]);

<<<<<<< HEAD
  const handleDelete = React.useCallback(async () => {
    if (!onFragmentDelete) return;
=======
  const handleDelete = React.useCallback(async (event: React.MouseEvent) => {
    if (!onFragmentDelete) return;
    if (!event.shiftKey && !await showPromisedOverlay('chat-message-delete-hosted-resource', { rejectWithValue: false }, ({ onResolve, onUserReject }) =>
      <ConfirmationModal
        open onClose={onUserReject} onPositive={() => onResolve(true)}
        confirmationText={<>Delete &quot;{fileName}&quot; from Anthropic servers?<br />This action cannot be undone.</>}
        positiveActionText='Delete'
      />,
    )) return;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
    setBusy('delete');
    setActionError(null);
    try {
      // remote deletion
      await apiAsync.llmAnthropic.fileApiDelete.mutate({ access, fileId });
      // fragment removal
      onFragmentDelete();
    } catch (error: any) {
      setActionError(error?.message || 'Delete failed');
    } finally {
      setBusy(false);
    }
<<<<<<< HEAD
  }, [access, fileId, onFragmentDelete]);
=======
  }, [access, fileId, fileName, onFragmentDelete, showPromisedOverlay]);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d


  const handleInline = React.useCallback(async () => {
    if (!onFragmentReplace) return;
    setBusy('inline');
    setActionError(null);
    try {
      const data = fileContent || (await refetchFileContent({ cancelRefetch: false, throwOnError: true })).data;
      if (!data) return;

      // text: inline as fenced code block
<<<<<<< HEAD
      if (data.mimeIsText) {
=======
      if (data.httpMimeIsText) {
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        const text = await data.blob.text();

        // fence with adaptive depth (extra backticks if content contains ```)
        let fence = '```';
        while (text.includes(fence) && fence.length < 10)
          fence += '`';
        onFragmentReplace(createTextContentFragment(`${fence}${fileName}\n${text}\n${fence}\n`));
      }
        // image: get dimensions, store in DBlob, and create a Zync asset reference
<<<<<<< HEAD
        // else if (data.mimeIsImage) {
=======
        // else if (data.httpMimeIsImage) {
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        //
        //   const { width, height } = await imageBlobGetDimensions(data.blob).catch(() => ({ width: 0, height: 0 }));
        //
        //   const dblobAssetId = await addDBImageAsset('app-chat', data.blob, {
        //     label: fileName,
        //     origin: { ot: 'generated', source: 'ai-text-to-image', generatorName: 'anthropic-code-execution', prompt: '', parameters: {}, generatedAt: new Date().toISOString() },
        //     metadata: { width, height },
        //   });
        //
        //   onFragmentReplace(createZyncAssetReferenceContentFragment(
        //     nanoidToUuidV4(dblobAssetId, 'convert-dblob-to-dasset'),
        //     fileName,
        //     'image',
        //     {
        //       pt: 'image_ref',
<<<<<<< HEAD
        //       dataRef: createDMessageDataRefDBlob(dblobAssetId, data.mimeType, data.blob.size),
=======
        //       dataRef: createDMessageDataRefDBlob(dblobAssetId, data.httpMimeType, data.blob.size),
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        //       ...(fileName ? { altText: fileName } : {}),
        //       ...(width ? { width } : {}),
        //       ...(height ? { height } : {}),
        //     },
        //   ));
      // }
      else
        return setActionError('Cannot inline this file type');

      // fire-and-forget: delete from provider
      apiAsync.llmAnthropic.fileApiDelete.mutate({ access, fileId }).catch(console.error);
    } catch (error: any) {
      setActionError(error?.message || 'Inline failed');
    } finally {
      setBusy(false);
    }
  }, [fileContent, refetchFileContent, access, fileId, fileName, onFragmentReplace]);


  const handleToggleAutoEmbed = React.useCallback(async () => {
    if (autoEmbedEnabled)
      return useAIPreferencesStore.getState().setVndAntInlineFiles('off');
    if (await showPromisedOverlay('chat-message-auto-embed-notice', { rejectWithValue: false }, ({ onResolve, onUserReject }) =>
      <ConfirmationModal
        open onClose={onUserReject} onPositive={() => onResolve(true)}
        noTitleBar
        lowStakes
        confirmationText={<>
          From now on, files generated by Claude tools (code execution, etc.) will be automatically downloaded and embedded into messages, then removed from Anthropic&apos;s File API.
          <br /><br />
          You can change this anytime in <b>Settings &gt; Chat AI &gt; Anthropic File Inlining</b>.
        </>}
        positiveActionText='Enable & Embed'
        negativeActionText='Cancel'
      />,
    )) {
      useAIPreferencesStore.getState().setVndAntInlineFiles('inline-file-and-delete');
      await handleInline();
    }
  }, [autoEmbedEnabled, handleInline, showPromisedOverlay]);


  const canCopy = !!metadata?.mimeIsText || !!metadata?.mimeIsImage;
  const canInline = !!onFragmentReplace && !!metadata?.mimeIsText; // for images, replace with ... && canCopy

  const isBusy = !!busy || metaLoading;
<<<<<<< HEAD
  const isFileGone = _errorIsNotFound(metaError);


  return (
    <HostedFileChip
      title={metaLoading ? 'Loading...' : isFileGone ? `${fileId} - file no longer available` : displayName}
      subtitle={metadata && <>{humanReadableBytes(metadata.size_bytes)} · <TimeAgo date={metadata.created_at} /> · {metadata.mime_type}</>}
      error={actionError || (metaError && !isFileGone ? (metaError.message || 'Could not load file info') : null)}
      busy={busy}
      disabled={isBusy}
      gone={isFileGone}
      onCopy={canCopy ? handleCopy : undefined}
      onDownload={handleDownload}
      onInline={onFragmentReplace ? handleInline : undefined}
      canInline={canInline}
      menuExtras={!autoEmbedEnabled && (
        // Auto-embed toggle - shared global preference
        <MenuItem disabled={!canInline || isBusy} onClick={handleToggleAutoEmbed}>
          <ListItemDecorator><Checkbox checked={autoEmbedEnabled} readOnly color='neutral' /></ListItemDecorator>
          <div>
            Always embed
            <Typography level='body-xs' sx={{ opacity: 0.6 }}>
              Change anytime in Settings
            </Typography>
          </div>
        </MenuItem>
      )}
      onDelete={onFragmentDelete ? handleDelete : undefined}
      deleteFrom='Anthropic'
      onRemove={onFragmentDelete}
    />
=======
  const hasError = !!metaError || !!actionError;
  const isFileGone = !!metaError && typeof metaError === 'object' && 'data' in metaError && (metaError.data?.httpStatus === 404 || metaError.data?.aixFHttpStatus === 404);


  return (
    <Sheet
      variant='soft'
      color='primary'
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mx: 1.5,
        px: 1.125,
        py: 0.5,
        borderRadius: 'sm',
        overflow: 'hidden',
        maxWidth: '100%',
        boxShadow: 'inset 1px 2px 2px -2px rgba(0, 0, 0, 0.2)',
      }}
    >
      <AttachFileRoundedIcon sx={{ fontSize: 'lg', opacity: 0.5 }} />

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Box className='agi-ellipsize' sx={{ fontSize: 'sm', fontWeight: 'md', color: hasError ? 'var(--joy-palette-danger-plainColor)' : undefined }}>
          {metaLoading ? 'Loading...' : isFileGone ? `${fileId} - file no longer available` : hasError ? `${displayName} - ${actionError || metaError?.message || 'Could not load file info'}` : displayName}
        </Box>
        {metadata && (
          <Box sx={{ fontSize: 'xs', opacity: 0.6 }}>
            {humanReadableBytes(metadata.size_bytes)} · <TimeAgo date={metadata.created_at} /> · {metadata.mime_type}
          </Box>
        )}
      </Box>

      {!isFileGone ? <>

        {canCopy && (
          <GoodTooltip title='Copy to clipboard'>
            <IconButton variant='soft' color='primary' disabled={isBusy} onClick={handleCopy} size='sm'>
              {busy === 'copy' ? <CircularProgress size='sm' /> : <ContentCopyIcon sx={{ fontSize: 'lg' }} />}
            </IconButton>
          </GoodTooltip>
        )}
        {/*{canInline && (*/}
        {/*  <GoodTooltip title='Embed in chat'>*/}
        {/*    <IconButton variant='soft' color='primary' disabled={isBusy} onClick={handleInline} size='sm'>*/}
        {/*      {busy === 'inline' ? <CircularProgress size='sm' /> : <VerticalAlignBottomIcon sx={{ fontSize: 'lg' }} />}*/}
        {/*    </IconButton>*/}
        {/*  </GoodTooltip>*/}
        {/*)}*/}
        <GoodTooltip title='Download file'>
          <IconButton variant='soft' color='primary' disabled={isBusy || isFileGone} onClick={handleDownload} size='sm'>
            {busy === 'download' ? <CircularProgress size='sm' /> : <DownloadIcon sx={{ fontSize: 'lg' }} />}
          </IconButton>
        </GoodTooltip>
        {(onFragmentDelete || onFragmentReplace) && (
          <Dropdown>
            <MenuButton slots={{ root: IconButton }} slotProps={{ root: { variant: 'soft', color: 'primary', size: 'sm', disabled: isBusy && busy !== 'inline' } }}>
              {(busy === 'delete' || busy === 'inline') ? <CircularProgress size='sm' /> : <MoreVertIcon sx={{ fontSize: 'lg' }} />}
            </MenuButton>
            <Menu placement='bottom-end' sx={{ minWidth: 220 }}>
              {/* Inline as doc attachment */}
              <MenuItem disabled={!canInline || isBusy} onClick={handleInline}>
                <ListItemDecorator><VerticalAlignBottomIcon /></ListItemDecorator>
                <div>
                  Embed
                  {!canInline && <Typography level='body-xs' sx={{ opacity: 0.6 }}>
                    File type not supported
                  </Typography>}
                </div>
              </MenuItem>
              {/* Auto-embed toggle - shared global preference */}
              {!autoEmbedEnabled && <>
                <MenuItem disabled={!canInline || isBusy} onClick={handleToggleAutoEmbed}>
                  <ListItemDecorator><Checkbox checked={autoEmbedEnabled} readOnly color='neutral' /></ListItemDecorator>
                  <div>
                    Always embed
                    <Typography level='body-xs' sx={{ opacity: 0.6 }}>
                      Change anytime in Settings
                    </Typography>
                  </div>
                </MenuItem>
              </>}
              {!!onFragmentDelete && <ListDivider />}
              {/* Delete from provider */}
              {!!onFragmentDelete && (
                <MenuItem color='danger' disabled={isBusy} onClick={handleDelete}>
                  <ListItemDecorator><DeleteOutlineIcon /></ListItemDecorator>
                  Delete
                </MenuItem>
              )}
            </Menu>
          </Dropdown>
        )}

      </> : onFragmentDelete && (
        <GoodTooltip title='Remove from message'>
          <IconButton variant='plain' color='danger' onClick={onFragmentDelete} size='sm'>
            <DeleteOutlineIcon sx={{ fontSize: 'lg' }} />
          </IconButton>
        </GoodTooltip>
      )}
    </Sheet>
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  );
}

function OpenAIContainerFileChip(props: {
  access: OpenAIAccessSchema,
  containerId: string,
  fileId: string,
  filename?: string,
  onFragmentDelete?: () => void,
  onFragmentReplace?: (newFragment: DMessageContentFragment) => void,
}) {

  // state
<<<<<<< HEAD
  const [busy, setBusy] = React.useState<HostedFileChipBusy>(false);
  const [actionError, setActionError] = React.useState<string | null>(null);
  const [fileGone, setFileGone] = React.useState(false); // learned from an action's 404: containers expire 20 minutes after their last use
=======
  const [busy, setBusy] = React.useState<false | 'download' | 'copy' | 'inline'>(false);
  const [actionError, setActionError] = React.useState<string | null>(null);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

  // props
  const { access, containerId, fileId, filename, onFragmentDelete, onFragmentReplace } = props;

<<<<<<< HEAD
  // no metadata endpoint: the citation filename is the only pre-download signal, and it names the downloaded blob's type
  const fileName = filename || fileId;
  const fileMimeType = guessMimeTypeFromFilename(fileName);

  // external state - download on-demand
  const selectFileBlob = React.useCallback((response: TDownloadedFile) => _base64ResponseToBlob(response, fileName), [fileName]);
  const { data: fileContent, refetch: refetchFileContent } = apiQuery.llmOpenAI.containerFileDownload.useQuery({ access, containerId, fileId }, {
    enabled: false, // on-demand only
    select: selectFileBlob,
  });

  // derive display info
=======
  // external state - download on-demand (no metadata endpoint: filename comes from the citation annotation)
  const { data: fileContent, refetch: refetchFileContent } = apiQuery.llmOpenAI.containerFileDownload.useQuery({ access, containerId, fileId }, {
    enabled: false, // on-demand only
    select: _base64ResponseToBlob,
  });

  // derive display info
  const fileName = filename || fileId;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  const displayName = fileName.length > 40 ? fileName.slice(0, 20) + '...' + fileName.slice(-15) : fileName;


  // handlers

  const handleDownload = React.useCallback(async () => {
    setBusy('download');
    setActionError(null);
    try {
      const data = fileContent || (await refetchFileContent({ cancelRefetch: false, throwOnError: true })).data;
      data && downloadBlob(data.blob, fileName);
    } catch (error: any) {
<<<<<<< HEAD
      _errorIsNotFound(error) ? setFileGone(true) : setActionError(error?.message || 'Download failed');
=======
      setActionError(error?.message || 'Download failed');
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
    } finally {
      setBusy(false);
    }
  }, [fileContent, refetchFileContent, fileName]);

  const handleCopy = React.useCallback(async () => {
    setBusy('copy');
    setActionError(null);
    try {
      const data = fileContent || (await refetchFileContent({ cancelRefetch: false, throwOnError: true })).data;
      if (!data) return;
<<<<<<< HEAD
      if (data.mimeIsText)
        copyToClipboard(await data.blob.text(), fileName);
      else if (data.mimeIsImage)
        await copyBlobPromiseToClipboard(data.mimeType, Promise.resolve(data.blob), fileName);
      else
        setActionError('Cannot copy this file type');
    } catch (error: any) {
      _errorIsNotFound(error) ? setFileGone(true) : setActionError(error?.message || 'Copy failed');
=======
      if (data.httpMimeIsText)
        copyToClipboard(await data.blob.text(), fileName);
      else
        copyBlobPromiseToClipboard(data.httpMimeType, Promise.resolve(data.blob), fileName);
    } catch (error: any) {
      setActionError(error?.message || 'Copy failed');
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
    } finally {
      setBusy(false);
    }
  }, [fileContent, refetchFileContent, fileName]);

  const handleInline = React.useCallback(async () => {
    if (!onFragmentReplace) return;
    setBusy('inline');
    setActionError(null);
    try {
      const data = fileContent || (await refetchFileContent({ cancelRefetch: false, throwOnError: true })).data;
      if (!data) return;
      // backstop the extension gate with the real downloaded content-type
<<<<<<< HEAD
      if (!data.mimeIsText) {
=======
      if (!data.httpMimeIsText) {
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        setActionError('Cannot embed this file type');
        return;
      }
      const text = await data.blob.text();
      // adaptive fence depth (extra backticks if the content itself contains ```)
      let fence = '```';
      while (text.includes(fence) && fence.length < 10) fence += '`';
      onFragmentReplace(createTextContentFragment(`${fence}${fileName}\n${text}\n${fence}\n`));
    } catch (error: any) {
<<<<<<< HEAD
      _errorIsNotFound(error) ? setFileGone(true) : setActionError(error?.message || 'Embed failed');
=======
      setActionError(error?.message || 'Embed failed');
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
    } finally {
      setBusy(false);
    }
  }, [fileContent, refetchFileContent, fileName, onFragmentReplace]);


<<<<<<< HEAD
  const handleDelete = React.useCallback(async () => {
    if (!onFragmentDelete) return;
    setBusy('delete');
    setActionError(null);
    try {
      // remote deletion (the route reports an expired container as already gone, which is the same outcome)
      await apiAsync.llmOpenAI.containerFileDelete.mutate({ access, containerId, fileId });
      // fragment removal
      onFragmentDelete();
    } catch (error: any) {
      setActionError(error?.message || 'Delete failed');
    } finally {
      setBusy(false);
    }
  }, [access, containerId, fileId, onFragmentDelete]);


  // let the message's 'sandbox:/mnt/data/<filename>' links trigger this download, while the file is known by name and alive
  const registerHostedLink = useHostedLinkRegister();
  React.useEffect(() => {
    if (!registerHostedLink || !filename || fileGone) return;
    return registerHostedLink(filename, handleDownload);
  }, [fileGone, filename, handleDownload, registerHostedLink]);


  const isBusy = !!busy;
  const canCopy = !!fileMimeType && (mimeTypeIsPlainText(fileMimeType) || mimeTypeIsSupportedImage(fileMimeType));
  const canInline = !!onFragmentReplace && !!fileMimeType && mimeTypeIsPlainText(fileMimeType);

  return (
    <HostedFileChip
      title={fileGone ? <>{displayName} <span style={{ color: 'var(--joy-palette-warning-plainColor)' }}>- container expired</span></> : displayName}
      tooltip='OpenAI container file'
      error={actionError}
      busy={busy}
      gone={fileGone}
      onCopy={canCopy ? handleCopy : undefined}
      onDownload={handleDownload}
      onInline={onFragmentReplace ? handleInline : undefined}
      canInline={canInline}
      onDelete={onFragmentDelete ? handleDelete : undefined}
      deleteFrom='OpenAI'
      onRemove={onFragmentDelete}
    />
=======
  const isBusy = !!busy;
  const hasError = !!actionError;
  const canInline = !!onFragmentReplace && _filenameLooksTextual(fileName);

  return (
    <Sheet
      variant='soft'
      color='primary'
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mx: 1.5,
        px: 1.125,
        py: 0.5,
        borderRadius: 'sm',
        overflow: 'hidden',
        maxWidth: '100%',
        boxShadow: 'inset 1px 2px 2px -2px rgba(0, 0, 0, 0.2)',
      }}
    >
      <AttachFileRoundedIcon sx={{ fontSize: 'lg', opacity: 0.5 }} />

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Box className='agi-ellipsize' sx={{ fontSize: 'sm', fontWeight: 'md', color: hasError ? 'var(--joy-palette-danger-plainColor)' : undefined }}>
          {hasError ? `${displayName} - ${actionError}` : displayName}
        </Box>
        <Box sx={{ fontSize: 'xs', opacity: 0.6 }}>
          OpenAI container file
        </Box>
      </Box>

      <GoodTooltip title='Copy to clipboard'>
        <IconButton variant='soft' color='primary' disabled={isBusy} onClick={handleCopy} size='sm'>
          {busy === 'copy' ? <CircularProgress size='sm' /> : <ContentCopyIcon sx={{ fontSize: 'lg' }} />}
        </IconButton>
      </GoodTooltip>
      {canInline && (
        <GoodTooltip title='Embed as text in the message'>
          <IconButton variant='soft' color='primary' disabled={isBusy} onClick={handleInline} size='sm'>
            {busy === 'inline' ? <CircularProgress size='sm' /> : <VerticalAlignBottomIcon sx={{ fontSize: 'lg' }} />}
          </IconButton>
        </GoodTooltip>
      )}
      <GoodTooltip title='Download file'>
        <IconButton variant='soft' color='primary' disabled={isBusy} onClick={handleDownload} size='sm'>
          {busy === 'download' ? <CircularProgress size='sm' /> : <DownloadIcon sx={{ fontSize: 'lg' }} />}
        </IconButton>
      </GoodTooltip>
      {!!onFragmentDelete && (
        <GoodTooltip title='Remove from message'>
          <IconButton variant='plain' color='danger' disabled={isBusy} onClick={onFragmentDelete} size='sm'>
            <DeleteOutlineIcon sx={{ fontSize: 'lg' }} />
          </IconButton>
        </GoodTooltip>
      )}
    </Sheet>
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  );
}


function GeminiFileChip(props: {
  access: GeminiAccessSchema,
  fileName: string,
  mimeType: string,
  isVideo: boolean,
  onFragmentDelete?: () => void,
}) {

  // state
<<<<<<< HEAD
  const [busy, setBusy] = React.useState<HostedFileChipBusy>(false);
  const [actionError, setActionError] = React.useState<string | null>(null);
=======
  const [busy, setBusy] = React.useState<false | 'download' | 'play' | 'delete'>(false);
  const [actionError, setActionError] = React.useState<string | null>(null);
  const { showPromisedOverlay } = useOverlayComponents();
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

  // props
  const { access, fileName, mimeType, isVideo, onFragmentDelete } = props;

  // external state - metadata (size/expiry/state). CSF-aware: fetches Google directly when access.clientSideFetch is
  // set (key stays client-side), else via the key-proxied tRPC route - see geminiFiles.client.ts. Keyed per
  // {host, fileName} (fileName is globally unique), so switching chats hits cache with no reload.
  const { data: metadata, isLoading: metaLoading, error: metaError } = useQuery({
    queryKey: ['gemini-file-metadata', access.geminiHost, fileName],
    queryFn: () => geminiFileGetMetadata(access, fileName),
    staleTime: Infinity, // metadata (size/expiry) is immutable once ACTIVE -> never refetch
    // the file reports PROCESSING right after generation and flips to ACTIVE within a few seconds - poll ONLY until
    // then so the 'processing…' label clears itself; at ACTIVE the interval returns false and staleTime:Infinity keeps it quiet forever
    refetchInterval: (query) => (query.state.data?.state === 'PROCESSING' ? 3000 : false),
  });

  // derived
  const shortId = fileName.replace(/^files\//, '');
  const ext = mimeType.split(';')[0].trim().split('/')[1] || 'bin';
  const downloadName = `gemini-${shortId}.${ext}`;
  const displayName = isVideo ? 'Gemini Generated Video' : 'Generated file';
  const isFileGone = geminiFileErrorIsGone(metaError);
  const isProcessing = metadata?.state === 'PROCESSING';
  const isBusy = !!busy || metaLoading;
<<<<<<< HEAD
=======
  const hasError = !!actionError || (!!metaError && !isFileGone);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d


  // handlers

  const getBlob = React.useCallback(() => geminiFileDownloadBlob(access, fileName), [access, fileName]);

  const handleDownload = React.useCallback(async () => {
    setBusy('download');
    setActionError(null);
    try {
      const blob = await getBlob();
      blob && downloadBlob(blob, downloadName);
    } catch (error: any) {
      setActionError(error?.message || 'Download failed');
    } finally {
      setBusy(false);
    }
  }, [getBlob, downloadName]);

  const handlePlay = React.useCallback(async () => {
    setBusy('play');
    setActionError(null);
    try {
      const blob = await getBlob();
      // reuse the ephemeral fullscreen overlay (revokes the object URL on close) - same playback as inline video
      blob && videoPlayObjectUrl(URL.createObjectURL(blob), 'AI Video');
    } catch (error: any) {
      setActionError(error?.message || 'Play failed');
    } finally {
      setBusy(false);
    }
  }, [getBlob]);

<<<<<<< HEAD
  const handleDelete = React.useCallback(() => {
    if (!onFragmentDelete) return;
=======
  const handleDelete = React.useCallback(async (event: React.MouseEvent) => {
    if (!onFragmentDelete) return;
    // confirm (shift-click to skip) - deletes the video from Google now; it would otherwise auto-expire in ~48h
    if (!event.shiftKey && !await showPromisedOverlay('chat-message-delete-hosted-resource', { rejectWithValue: false }, ({ onResolve, onUserReject }) =>
      <ConfirmationModal
        open onClose={onUserReject} onPositive={() => onResolve(true)}
        confirmationText={<>Delete this generated video from Google now?<br />It would otherwise auto-expire in ~48h.</>}
        positiveActionText='Delete'
      />,
    )) return;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
    setBusy('delete');
    // best-effort remote delete (CSF-aware; a 404 just means it already expired), then drop the fragment
    geminiFileDelete(access, fileName).catch(console.error);
    onFragmentDelete();
<<<<<<< HEAD
  }, [access, fileName, onFragmentDelete]);


  return (
    <HostedFileChip
      title={metaLoading ? 'Loading...' : isFileGone ? 'Video no longer available (expired)' : displayName}
      subtitle={metadata && !isFileGone && <>
        {humanReadableBytes(metadata.sizeBytes)}
        {metadata.expirationTime && <> · expires <TimeAgo date={metadata.expirationTime} /></>}
        {isProcessing && ' · processing…'}
      </>}
      error={actionError || (metaError && !isFileGone ? 'Could not load file info' : null)}
      busy={busy}
      disabled={isBusy}
      gone={isFileGone}
      leading={isVideo && <HostedFileChipButton title='Play' icon={<PlayArrowRoundedIcon sx={{ fontSize: 'lg' }} />} busy={busy === 'play'} disabled={isBusy} onClick={handlePlay} />}
      onDownload={handleDownload}
      onDelete={onFragmentDelete ? handleDelete : undefined}
      deleteFrom='Google'
      onRemove={onFragmentDelete}
    />
  );
}


/** URL-referenced video (user-added, e.g. YouTube): provider-fetched, so no credentials or download - a link-out card. */
function UrlVideoChip(props: {
  url: string,
  muted: boolean,
  onToggleMuted?: () => void,
  onFragmentDelete?: () => void,
}) {
  const { muted } = props;
  const youTubeVideoId = extractYoutubeVideoIDFromURL(props.url);
  return (
    <Sheet variant='outlined' sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 1, py: 0.5, borderRadius: 'sm', maxWidth: '100%' }}>

      {youTubeVideoId ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`https://i.ytimg.com/vi/${youTubeVideoId}/default.jpg`} alt='Video' style={{ width: 60, height: 45, objectFit: 'cover', borderRadius: 4, flexShrink: 0, ...(muted && { opacity: 0.4, filter: 'grayscale(1)' }) }} />
      ) : (
        <PlayArrowRoundedIcon sx={{ fontSize: 'xl2', color: 'primary.solidBg', ...(muted && { opacity: 0.4 }) }} />
      )}

      <GoodTooltip title={(muted ? 'Video muted' : 'Video shared with the AI') + ' - open in a new tab'}>
        <Typography
          level='body-sm' component='a' href={props.url} target='_blank' rel='noopener noreferrer'
          sx={{ minWidth: 0, textDecoration: 'none', ...(muted && { opacity: 0.5 }), '&:hover': { textDecoration: 'underline' } }}
        >
          {props.url.replace(/^https?:\/\/(www\.)?/, '')}
        </Typography>
      </GoodTooltip>

      {!!props.onToggleMuted && (
        <GoodTooltip title={muted ? 'Muted: not sent to the AI - click to unmute' : 'Sent with every message - click to mute'}>
          <IconButton size='sm' variant={muted ? 'solid' : 'plain'} color={muted ? 'warning' : undefined} onClick={props.onToggleMuted}>
            {muted ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
          </IconButton>
        </GoodTooltip>
      )}

      {!!props.onFragmentDelete && (
        <IconButton size='sm' onClick={props.onFragmentDelete}>
          <DeleteOutlineIcon />
        </IconButton>
      )}

=======
  }, [access, fileName, onFragmentDelete, showPromisedOverlay]);


  return (
    <Sheet
      variant='soft'
      color='primary'
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mx: 1.5,
        px: 1.125,
        py: 0.5,
        borderRadius: 'sm',
        overflow: 'hidden',
        maxWidth: '100%',
        boxShadow: 'inset 1px 2px 2px -2px rgba(0, 0, 0, 0.2)',
      }}
    >
      <AttachFileRoundedIcon sx={{ fontSize: 'lg', opacity: 0.5 }} />

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Box className='agi-ellipsize' sx={{ fontSize: 'sm', fontWeight: 'md', color: hasError ? 'var(--joy-palette-danger-plainColor)' : undefined }}>
          {metaLoading ? 'Loading...' : isFileGone ? 'Video no longer available (expired)' : hasError ? `${displayName} - ${actionError || 'Could not load file info'}` : displayName}
        </Box>
        {metadata && !isFileGone && (
          <Box sx={{ fontSize: 'xs', opacity: 0.6 }}>
            {humanReadableBytes(metadata.sizeBytes)}
            {metadata.expirationTime && <> · expires <TimeAgo date={metadata.expirationTime} /></>}
            {isProcessing && ' · processing…'}
          </Box>
        )}
      </Box>

      {!isFileGone ? <>

        {isVideo && (
          <GoodTooltip title='Play'>
            <IconButton variant='soft' color='primary' disabled={isBusy} onClick={handlePlay} size='sm'>
              {busy === 'play' ? <CircularProgress size='sm' /> : <PlayArrowRoundedIcon sx={{ fontSize: 'lg' }} />}
            </IconButton>
          </GoodTooltip>
        )}
        <GoodTooltip title='Download file'>
          <IconButton variant='soft' color='primary' disabled={isBusy} onClick={handleDownload} size='sm'>
            {busy === 'download' ? <CircularProgress size='sm' /> : <DownloadIcon sx={{ fontSize: 'lg' }} />}
          </IconButton>
        </GoodTooltip>
        {!!onFragmentDelete && (
          <GoodTooltip title='Delete from Google & remove'>
            <IconButton variant='plain' color='danger' disabled={isBusy} onClick={handleDelete} size='sm'>
              {busy === 'delete' ? <CircularProgress size='sm' /> : <DeleteOutlineIcon sx={{ fontSize: 'lg' }} />}
            </IconButton>
          </GoodTooltip>
        )}

      </> : onFragmentDelete && (
        <GoodTooltip title='Remove from message'>
          <IconButton variant='plain' color='danger' onClick={onFragmentDelete} size='sm'>
            <DeleteOutlineIcon sx={{ fontSize: 'lg' }} />
          </IconButton>
        </GoodTooltip>
      )}
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
    </Sheet>
  );
}


function NoAccessChip(props: { fileId: string }) {
  return (
    <Sheet variant='outlined' sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.5, borderRadius: 'sm' }}>
      <AttachFileRoundedIcon sx={{ fontSize: 'lg', opacity: 0.4 }} />
      <Typography level='body-sm' sx={{ opacity: 0.5 }}>
        {props.fileId} (no credentials)
      </Typography>
    </Sheet>
  );
}


export function BlockPartHostedResource(props: {
  hostedResourcePart: DMessageHostedResourcePart,
  fragmentId: DMessageFragmentId,
  messageGeneratorLlmId?: string | null,
  contentScaling: ContentScaling,
<<<<<<< HEAD
  isEditingMessage?: boolean,
=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  onFragmentDelete?: (fragmentId: DMessageFragmentId) => void,
  onFragmentReplace?: (fragmentId: DMessageFragmentId, newFragment: DMessageContentFragment) => void,
}) {

<<<<<<< HEAD
  const { muted, resource } = props.hostedResourcePart;
=======
  const { resource } = props.hostedResourcePart;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  const { fragmentId, onFragmentDelete, onFragmentReplace } = props;

  const handleFragmentDelete = React.useCallback(() => {
    onFragmentDelete?.(fragmentId);
  }, [fragmentId, onFragmentDelete]);

  const handleFragmentReplace = React.useCallback((newFragment: DMessageContentFragment) => {
    onFragmentReplace?.(fragmentId, newFragment);
  }, [fragmentId, onFragmentReplace]);

<<<<<<< HEAD
  const handleToggleMuted = React.useCallback(() => {
    // same-fId replace: identical content, flipped muted state - keeps the fragment identity stable
    onFragmentReplace?.(fragmentId, { ...createHostedResourceContentFragment(resource, !muted), fId: fragmentId });
  }, [fragmentId, muted, onFragmentReplace, resource]);

=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  // reactive service + access resolution (hooks must run unconditionally - gated by the resolved 'via')
  const antAccess = useLlmServiceAccess(resource.via === 'anthropic' ? props.messageGeneratorLlmId : undefined, 'anthropic');
  const oaiAccess = useLlmServiceAccess(resource.via === 'openai-container' ? props.messageGeneratorLlmId : undefined, 'openai');
  const gemAccess = useLlmServiceAccess(resource.via === 'gemini-file' ? props.messageGeneratorLlmId : undefined, 'googleai');

<<<<<<< HEAD
  // URL-referenced media: public URL, no credentials involved
  if (resource.via === 'url')
    return (
      <UrlVideoChip
        url={resource.url}
        muted={!!muted}
        onToggleMuted={onFragmentReplace ? handleToggleMuted : undefined}
        // mute is the quick control; delete only while editing the message
        onFragmentDelete={(onFragmentDelete && props.isEditingMessage) ? handleFragmentDelete : undefined}
      />
    );

=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  if (resource.via === 'anthropic' && antAccess)
    return (
      <AnthropicFileChip
        access={antAccess}
        fileId={resource.fileId}
        contentScaling={props.contentScaling}
        onFragmentDelete={onFragmentDelete ? handleFragmentDelete : undefined}
        onFragmentReplace={onFragmentReplace ? handleFragmentReplace : undefined}
      />
    );

  if (resource.via === 'openai-container' && oaiAccess)
    return (
      <OpenAIContainerFileChip
        access={oaiAccess}
        containerId={resource.containerId}
        fileId={resource.fileId}
        filename={resource.filename}
        onFragmentDelete={onFragmentDelete ? handleFragmentDelete : undefined}
        onFragmentReplace={onFragmentReplace ? handleFragmentReplace : undefined}
      />
    );

  if (resource.via === 'gemini-file' && gemAccess)
    return (
      <GeminiFileChip
        access={gemAccess}
        fileName={resource.fileName}
        mimeType={resource.mimeType}
        isVideo={!!resource.isVideo}
        onFragmentDelete={onFragmentDelete ? handleFragmentDelete : undefined}
      />
    );

  const fallbackLabel = !resource ? 'unknown' : 'fileId' in resource ? resource.fileId : 'fileName' in resource ? resource.fileName : 'unknown';
  return <NoAccessChip fileId={fallbackLabel} />;
}
