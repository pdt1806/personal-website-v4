import { UseFormReturnType } from '@mantine/form';

export interface TechnologiesType {
  name: string;
  icon?: string;
}

export interface WorkType {
  title: string;
  description: string;
  img: string;
  source: string;
  url: string;
  collaborators?: {
    name: string;
    link: string;
  }[];
}

// export type ContactForm = UseFormReturnType<
//   {
//     email: string;
//     fullName: string;
//     message: string;
//   },
//   {
//     email: string;
//     fullName: string;
//     message: string;
//   },
//   {
//     email: (value: unknown) => SyncReactNode;
//     fullName: (value: unknown) => SyncReactNode;
//     message: (value: unknown) => SyncReactNode;
//   }
// >;

export type ContactFormValues = {
  email: string;
  fullName: string;
  message: string;
};

export type ContactFormType = UseFormReturnType<
  ContactFormValues,
  (values: ContactFormValues) => ContactFormValues
>;
