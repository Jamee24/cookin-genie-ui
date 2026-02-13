/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IMessagePayload {
  body: string;
  chatSessionId: string | null | undefined;
  file: IMessageFilePayload | null;
}

export interface IMessageFilePayload {
  id: number;
  name: string;
  displayName: string;
  folder: any;
  fileType: number;
  contentType: string;
  size: number;
  isTemporaryLocated: boolean;
  extension: string;
  viewPath: any;
}
