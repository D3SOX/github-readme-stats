// Generated file — see .github/CONTRIBUTING.md

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
import type * as Types from "./common.js";

import { graphqlDocument } from "../graphqlDocument.js";
export type RepoNodeFragment = {
  name: string;
  stargazerCount: number;
  owner: { login: string } | { login: string };
};

export type RepoStarsFragment = {
  repositories: {
    totalCount: number;
    nodes: Array<{
      name: string;
      stargazerCount: number;
      owner: { login: string } | { login: string };
    } | null> | null;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  };
};

export type UserReposQueryVariables = Exact<{
  login: string;
  after?: string | null | undefined;
  ownerAffiliations?:
    | Array<Types.RepositoryAffiliation | null | undefined>
    | Types.RepositoryAffiliation
    | null
    | undefined;
}>;

export type UserReposQuery = {
  user: {
    repositories: {
      totalCount: number;
      nodes: Array<{
        name: string;
        stargazerCount: number;
        owner: { login: string } | { login: string };
      } | null> | null;
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
    };
  } | null;
};

export type UserInfoQueryVariables = Exact<{
  login: string;
  includeDiscussions: boolean;
  includeDiscussionsAnswers: boolean;
  includeContributionYears: boolean;
  startTime?: string | null | undefined;
}>;

export type UserInfoQuery = {
  user: {
    name: string | null;
    login: string;
    commits: { totalCommitContributions: number };
    followers: { totalCount: number };
    repositoryDiscussions?: { totalCount: number };
    repositoryDiscussionComments?: { totalCount: number };
    contributionsCollection?: { contributionYears: Array<number> };
  } | null;
};

export type UserInfoReviewsQueryVariables = Exact<{
  login: string;
}>;

export type UserInfoReviewsQuery = {
  user: { reviews: { totalPullRequestReviewContributions: number } } | null;
};

export type UserInfoPullRequestsQueryVariables = Exact<{
  login: string;
  includeMergedPullRequests: boolean;
}>;

export type UserInfoPullRequestsQuery = {
  user: {
    pullRequests: { totalCount: number };
    mergedPullRequests?: { totalCount: number };
  } | null;
};

export type UserInfoIssuesQueryVariables = Exact<{
  login: string;
}>;

export type UserInfoIssuesQuery = {
  user: {
    openIssues: { totalCount: number };
    closedIssues: { totalCount: number };
  } | null;
};

export type UserInfoContributedToQueryVariables = Exact<{
  login: string;
  includeUserRepositories: boolean;
}>;

export type UserInfoContributedToQuery = {
  user: { repositoriesContributedTo: { totalCount: number } } | null;
};

export type YearContributionsFragment = {
  contributionCalendar: { totalContributions: number };
};

export type RangeContributionsByRepoFragment = {
  commitContributionsByRepository: Array<{
    repository: { nameWithOwner: string };
  }>;
  issueContributionsByRepository: Array<{
    repository: { nameWithOwner: string };
  }>;
  pullRequestContributionsByRepository: Array<{
    repository: { nameWithOwner: string };
  }>;
  repositoryContributions?: {
    nodes: Array<{ repository: { nameWithOwner: string } } | null> | null;
  };
};

export const UserReposDocument = graphqlDocument<
  UserReposQuery,
  UserReposQueryVariables
>(`
query userRepos($login: String!, $after: String, $ownerAffiliations: [RepositoryAffiliation]) {
  user(login: $login) {
    ...RepoStars
  }
}
fragment RepoStars on User {
  repositories(
    first: 100
    after: $after
    ownerAffiliations: $ownerAffiliations
    orderBy: {direction: DESC, field: STARGAZERS}
  ) {
    totalCount
    nodes {
      ...RepoNode
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
fragment RepoNode on Repository {
  name
  stargazerCount
  owner {
    login
  }
}`);

export const UserInfoDocument = graphqlDocument<
  UserInfoQuery,
  UserInfoQueryVariables
>(`
query userInfo($login: String!, $includeDiscussions: Boolean!, $includeDiscussionsAnswers: Boolean!, $includeContributionYears: Boolean!, $startTime: DateTime = null) {
  user(login: $login) {
    name
    login
    commits: contributionsCollection(from: $startTime) {
      totalCommitContributions
    }
    followers {
      totalCount
    }
    repositoryDiscussions @include(if: $includeDiscussions) {
      totalCount
    }
    repositoryDiscussionComments(onlyAnswers: true) @include(if: $includeDiscussionsAnswers) {
      totalCount
    }
    contributionsCollection @include(if: $includeContributionYears) {
      contributionYears
    }
  }
}`);

export const UserInfoReviewsDocument = graphqlDocument<
  UserInfoReviewsQuery,
  UserInfoReviewsQueryVariables
>(`
query userInfoReviews($login: String!) {
  user(login: $login) {
    reviews: contributionsCollection {
      totalPullRequestReviewContributions
    }
  }
}`);

export const UserInfoPullRequestsDocument = graphqlDocument<
  UserInfoPullRequestsQuery,
  UserInfoPullRequestsQueryVariables
>(`
query userInfoPullRequests($login: String!, $includeMergedPullRequests: Boolean!) {
  user(login: $login) {
    pullRequests(first: 1) {
      totalCount
    }
    mergedPullRequests: pullRequests(states: MERGED) @include(if: $includeMergedPullRequests) {
      totalCount
    }
  }
}`);

export const UserInfoIssuesDocument = graphqlDocument<
  UserInfoIssuesQuery,
  UserInfoIssuesQueryVariables
>(`
query userInfoIssues($login: String!) {
  user(login: $login) {
    openIssues: issues(states: OPEN) {
      totalCount
    }
    closedIssues: issues(states: CLOSED) {
      totalCount
    }
  }
}`);

export const UserInfoContributedToDocument = graphqlDocument<
  UserInfoContributedToQuery,
  UserInfoContributedToQueryVariables
>(`
query userInfoContributedTo($login: String!, $includeUserRepositories: Boolean!) {
  user(login: $login) {
    repositoriesContributedTo(
      first: 1
      contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]
      includeUserRepositories: $includeUserRepositories
    ) {
      totalCount
    }
  }
}`);
