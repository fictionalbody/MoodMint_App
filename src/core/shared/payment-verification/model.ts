export function shouldShowPollTimeoutUi(options: {
  isError: boolean;
  pollExpired: boolean;
  isFetching: boolean;
  isTerminalStatus: boolean;
}): boolean {
  const { isError, pollExpired, isFetching, isTerminalStatus } = options;
  return isError || (pollExpired && !isTerminalStatus && !isFetching);
}
