import { gql } from '@apollo/client';

export const GetSentences = gql`
  query GetSentences {
    sentence {
      id
      quote
      author
    }
  }
`;
