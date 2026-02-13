export interface IReview {
  reviewId: string;
  orderId: string;
  genieId: string;
  genieName: string;
  customerName: string;
  customerId: string;
  orderRating: number;
  description: string;
  orderReview: string;
  cookinGenieRating: number;
  workDescription: string;
  nextTimeDescription: string;
  orderNo: null;
}

export interface Reviews {
  orderId: string;
  isPlatformReviewed: boolean;
  isOrderReviewed: boolean;
  orderReview: ReviewQuestionResponse[];
  platformReview: ReviewQuestionResponse[];
}

export interface ReviewQuestionResponse {
  id:string;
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
