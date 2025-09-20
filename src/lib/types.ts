export type Email = {
  id: string;
  sender: {
    name: string;
    email: string;
    avatar: string;
  };
  subject: string;
  content: string;
  date: string;
  read: boolean;
};
