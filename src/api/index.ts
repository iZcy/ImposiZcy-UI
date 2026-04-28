import type { AxiosInstance } from 'axios';
import type {
  PrintTemplate,
  RenderJob,
  ImageOutput,
  CreateTemplateRequest,
  RenderRequest,
} from '../types';

export interface ImposiZcyApiConfig {
  baseUrl: string;
  axiosInstance?: AxiosInstance;
  getAuthToken?: () => string | null;
}

export class ImposiZcyApi {
  private axios: AxiosInstance;

  constructor(config: ImposiZcyApiConfig) {
    const axios = config.axiosInstance ?? (() => {
      throw new Error('axios instance required');
    })() as any;
    this.axios = axios;
  }

  async listTemplates(): Promise<PrintTemplate[]> {
    const res = await this.axios.get('/templates');
    return res.data;
  }

  async getTemplate(id: string): Promise<PrintTemplate> {
    const res = await this.axios.get(`/templates/${id}`);
    return res.data;
  }

  async createTemplate(data: CreateTemplateRequest): Promise<PrintTemplate> {
    const res = await this.axios.post('/templates', data);
    return res.data;
  }

  async render(req: RenderRequest): Promise<RenderJob> {
    const res = await this.axios.post('/render', req);
    return res.data;
  }

  async getRenderJob(id: string): Promise<RenderJob> {
    const res = await this.axios.get(`/render/jobs/${id}`);
    return res.data;
  }

  async listImages(): Promise<ImageOutput[]> {
    const res = await this.axios.get('/images');
    return res.data;
  }
}

export function createImposiZcyApi(config: ImposiZcyApiConfig): ImposiZcyApi {
  return new ImposiZcyApi(config);
}
