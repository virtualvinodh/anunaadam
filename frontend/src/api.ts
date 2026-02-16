import axios from 'axios';

export interface TranscriptionParams {
  text: string;
  tooltip?: number;
  method?: number;
  target?: string;
}

export const fetchTranscription = async (params: TranscriptionParams) => {
  const formData = new URLSearchParams();
  formData.append('text', params.text);
  if (params.tooltip) formData.append('tooltip', params.tooltip.toString());
  if (params.method) formData.append('method', params.method.toString());
  if (params.target && params.target !== 'IPA') formData.append('target', params.target);

  const response = await axios.post('/api.php', formData);
  return response.data;
};

export const updateSession = async (key: string, value: string) => {
  const formData = new URLSearchParams();
  formData.append('varb', key);
  formData.append('vale', value);
  await axios.post('/session.php', formData);
};

export const fetchTranslation = async (text: string, lang: 'ta' | 'en') => {
  const response = await axios.get('/translation.php', {
    params: { txt: text, lang }
  });
  return response.data;
};
