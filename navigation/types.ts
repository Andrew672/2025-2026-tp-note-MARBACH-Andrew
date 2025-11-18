import { JobProps } from "../store/types";

export type RootStackParamList = {
  Home: undefined;
  JobDetail: { job: JobProps };
  Favorites: undefined;
};
