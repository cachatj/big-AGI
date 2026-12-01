import * as React from 'react';
import TimeAgo from 'react-timeago';

import type { SxProps } from '@mui/joy/styles/types';
<<<<<<< HEAD
import { Box, IconButton, Link, Typography } from '@mui/joy';

import { llmsGetVendorIcon } from '~/modules/llms/components/LLMVendorIcon';

import type { DMessage, DMessageRole } from '~/common/stores/chat/chat.message';
import type { Immutable } from '~/common/types/immutable.types';
import type { FormRadioOption } from '~/common/components/forms/FormRadioControl';
import { FormChipGroupControl } from '~/common/components/forms/FormChipGroupControl';
import { GoodModal } from '~/common/components/modals/GoodModal';
import { PhGearSixIcon } from '~/common/components/icons/phosphor/PhGearSixIcon';
import { TooltipOutlined } from '~/common/components/TooltipOutlined';
import { capitalizeFirstLetter } from '~/common/util/textUtils';
import { optimaActions } from '~/common/layout/optima/useOptima';
import { tooltipMetricsGridSx, prettyMessageMetrics, prettyShortChatModelName, prettyTokenStopReason } from '~/common/util/dMessageUtils';
import { useLLMExists } from '~/common/stores/llms/llms.hooks';
=======
import { Box } from '@mui/joy';

import { llmsGetVendorIcon } from '~/modules/llms/components/LLMVendorIcon';

import type { DMessage } from '~/common/stores/chat/chat.message';
import type { Immutable } from '~/common/types/immutable.types';
import { GoodModal } from '~/common/components/modals/GoodModal';
import { tooltipMetricsGridSx, prettyMessageMetrics, prettyShortChatModelName, prettyTokenStopReason } from '~/common/util/dMessageUtils';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d


const contentSx: SxProps = {
  fontSize: 'sm',
  display: 'grid',
  gap: 1.5,
};

<<<<<<< HEAD
const modelHeaderSx: SxProps = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.25,
  p: 1.25,
  minWidth: 0,
  borderRadius: 'sm',
  backgroundColor: 'background.level1',
  boxShadow: 'inset 1px 1px 4px -2px rgba(0, 0, 0, 0.2)',
=======
const vendorIconContainerSx: SxProps = {
  display: 'flex',
  alignItems: 'center',
  gap: 1,
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
};

const timestampSx: SxProps = {
  fontSize: 'xs',
  color: 'text.tertiary',
};

<<<<<<< HEAD
// 'system' is not offered: AIX takes the system instruction from the first message only
const _roleOptions: FormRadioOption<Exclude<DMessageRole, 'system'>>[] = [
  { value: 'user', label: 'User' },
  { value: 'assistant', label: 'Assistant' },
];

=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

export function ChatMessageInfoPopup(props: {
  open: boolean,
  onClose: () => void,
  message: Immutable<DMessage>,
<<<<<<< HEAD
  onRoleChange?: (role: DMessageRole) => void,
}) {

  const { message, onClose, onRoleChange } = props;
  const { generator, created, updated, role } = message;

  const isAix = generator?.mgt === 'aix';
  const modelId = isAix ? generator.aix?.mId : undefined;
  const modelExists = useLLMExists(modelId);
=======
}) {

  const { message } = props;
  const { generator, created, updated, tokenCount, role } = message;

  const isAix = generator?.mgt === 'aix';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  const vendorId = isAix ? generator.aix?.vId ?? null : null;
  const VendorIcon = vendorId ? llmsGetVendorIcon(vendorId) : null;
  const metrics = generator?.metrics ? prettyMessageMetrics(generator.metrics, 'extra') : null;
  const stopReason = generator?.tokenStopReason ? prettyTokenStopReason(generator.tokenStopReason, 'extra') : null;

<<<<<<< HEAD
  const handleOpenModelOptions = React.useCallback(() => {
    if (!modelId || !modelExists) return;
    onClose();
    optimaActions().openModelOptions(modelId, 'parameters');
  }, [modelExists, modelId, onClose]);

  return (
    <GoodModal
      open={props.open}
      onClose={onClose}
      title={`${capitalizeFirstLetter(role)} Message Info`}
      hideBottomClose
      unfilterBackdrop
=======
  return (
    <GoodModal
      open={props.open}
      onClose={props.onClose}
      title='Message Info'
      hideBottomClose
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
      sx={{ minWidth: { xs: 300, sm: 400 }, maxWidth: 480 }}
    >
      <Box sx={contentSx}>

<<<<<<< HEAD
        {/* Model identity and settings */}
        {generator && (
          <Box sx={modelHeaderSx}>
            {VendorIcon && <VendorIcon sx={{ flexShrink: 0 }} />}
            <Box sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
              <Typography level='title-sm'>
                {modelExists ? (
                  <Link component='button' type='button' color='neutral' underline='hover' onClick={handleOpenModelOptions} sx={{ textAlign: 'left' }}>
                    {prettyShortChatModelName(generator.name)}
                  </Link>
                ) : prettyShortChatModelName(generator.name)}
              </Typography>
              {modelId && <Typography level='body-xs' sx={{ mt: 0.25 }}>{modelId}</Typography>}
            </Box>
            {modelExists && (
              <TooltipOutlined title='Model Settings'>
                <IconButton size='sm' variant='soft' color='neutral' aria-label='Model Settings' onClick={handleOpenModelOptions} sx={{ flexShrink: 0 }}>
                  <PhGearSixIcon />
                </IconButton>
              </TooltipOutlined>
            )}
          </Box>
        )}

        {/* Message metadata */}
        <Box sx={tooltipMetricsGridSx}>
          {(onRoleChange && role !== 'system') ? <>
            <Box sx={{ alignSelf: 'center' }}>Role:</Box>
            <FormChipGroupControl
              size='sm'
              title=''
              renderVariant='solid'
              options={_roleOptions}
              value={role}
              onChange={value => value !== role && onRoleChange(value)}
            />
          </> : <>
            <div>Role:</div>
            <div>{role}</div>
          </>}
          {/*{message.tokenCount > 0 && <>*/}
          {/*  <div>Tokens:</div>*/}
          {/*  <div>{message.tokenCount.toLocaleString()} (visible text ~approx)</div>*/}
          {/*</>}*/}
          {generator?.providerInfraLabel && <>
            <div>Provider:</div>
            <div>{generator.providerInfraLabel}</div>
          </>}
          {stopReason && <>
            <div>Status:</div>
            <div>{stopReason}</div>
          </>}
        </Box>

        {/* Metrics (tokens, speed, cost, time) */}
        {metrics}

=======
        {/* Model / Generator */}
        {generator && (
          <Box sx={tooltipMetricsGridSx}>
            <div>Model:</div>
            <div>
              {VendorIcon
                ? <Box sx={vendorIconContainerSx}><VendorIcon />{prettyShortChatModelName(generator.name)}</Box>
                : prettyShortChatModelName(generator.name)}
            </div>
            {isAix && generator.aix?.mId && <>
              <div>ID:</div>
              <div style={{ opacity: 0.75 }}>{generator.aix.mId}</div>
            </>}
            {generator.providerInfraLabel && <>
              <div>Provider:</div>
              <div>{generator.providerInfraLabel}</div>
            </>}
            {stopReason && <>
              <div>Status:</div>
              <div>{stopReason}</div>
            </>}
          </Box>
        )}

        {/* Metrics (tokens, speed, cost, time) */}
        {metrics}

        {/* Message metadata */}
        <Box sx={tooltipMetricsGridSx}>
          <div>Role:</div>
          <div>{role}</div>
          {tokenCount > 0 && <>
            <div>Tokens:</div>
            <div>{tokenCount.toLocaleString()} (visible text ~approx)</div>
          </>}
        </Box>

>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        {/* Timestamps */}
        <Box sx={timestampSx}>
          {!!created && <div>Created <TimeAgo date={created} /> - {new Date(created).toLocaleString()}</div>}
          {!!updated && <div>Updated <TimeAgo date={updated} /> - {new Date(updated).toLocaleString()}</div>}
        </Box>

      </Box>
    </GoodModal>
  );
}
