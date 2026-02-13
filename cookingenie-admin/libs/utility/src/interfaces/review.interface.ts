export interface Reviews {
  orderId: string;
  isPlatformReviewed: boolean;
  isOrderReviewed: boolean;
  orderReview: ReviewQuestionResponse[];
  platformReview: ReviewQuestionResponse[];
}

export interface ReviewQuestionResponse {
  id: string;
  questionId: string;
  questionName: string;
  questionType: number;
  questionPlatform: number;
  isRequired: boolean;
  response: string;
  questionSequence?: number;
}

export interface PostOrderReview {
  orderId: string
  userId: string
  orderNo: number
  reviewQuestionResponse: ReviewQuestionResponse[]
}


export interface IReviewData {
  orderNo: number
  orderId: string
  genieId: string
  genieName: string
  customerId: string
  customerName: string
  isPublished: boolean
  averageCustomerFeedback: number
  averageGenieFeedback: number
  customerFeedback: any[]
  genieFeedback: any[]
}

export interface PublishReview {
  orderId: string
  isPublished: boolean
}

export interface GenieOrderReview {
  images:any[]
  questions:ReviewQuestionResponse[]
}

export interface GenieImageUpload {
  id: number,
  fileId: string,
  name: string
  displayName: string
  folder: string
  fileType: number
  contentType: string
  size: number
  isTemporaryLocated: boolean
  extension: string
  viewPath: string
}