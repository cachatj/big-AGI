import * as React from 'react';

import { FormControl, Option, Select } from '@mui/joy';

import { FormLabelStart } from '~/common/components/forms/FormLabelStart';
import { Link } from '~/common/components/Link';
<<<<<<< HEAD
import { modelPickOrAuto } from '~/common/util/modelPickUtils';

import type { DProfileOpenRouterImages } from '../t2i.types';
import { OPENROUTER_IMAGE_MODEL_IDS, OPENROUTER_IMAGE_MODELS } from '../t2i.config';
=======

import type { DProfileOpenRouterImages } from '../t2i.types';
import { OPENROUTER_IMAGE_MODELS } from '../t2i.config';
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d


export function OpenRouterT2ISettings(props: {
  profile: DProfileOpenRouterImages;
  onUpdateProfile: (update: Partial<DProfileOpenRouterImages>) => void;
}) {

  const { profile, onUpdateProfile } = props;

  return <>

    <FormControl orientation='horizontal' sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
      <FormLabelStart
        title='Model'
        description={<Link level='body-sm' href='https://openrouter.ai/models?fmt=cards&output_modalities=image' target='_blank'>Image models</Link>}
      />
      <Select
<<<<<<< HEAD
        value={modelPickOrAuto(profile.imageModelId, OPENROUTER_IMAGE_MODEL_IDS) ?? 'auto'}
        onChange={(_event, value) => value && onUpdateProfile({ imageModelId: modelPickOrAuto(value, OPENROUTER_IMAGE_MODEL_IDS) ?? null })}
=======
        value={profile.imageModelId || 'auto'}
        onChange={(_event, value) => value && onUpdateProfile({ imageModelId: value === 'auto' ? null : value })}
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        slotProps={{ button: { sx: { whiteSpace: 'inherit' } } }}
        sx={{ minWidth: '10rem' }}
      >
        {OPENROUTER_IMAGE_MODELS.map(option => (
          <Option key={option.value} value={option.value}>
            {option.label}
          </Option>
        ))}
        {/* null selection - resolved at generation time, floats with the catalog */}
        <Option value='auto'>Auto</Option>
      </Select>
    </FormControl>

  </>;
}
