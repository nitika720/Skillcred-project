
export interface Product {
  id: number;
  name: string;
  price: number;
  tags: string[];
  imageUrl: string;
}

export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
}
