export function navigateToErrorScreen(navigation: any, errorOrResponse: any) {
  if (navigation && typeof navigation.navigate === 'function') {
    let errorType = 'UNKNOWN';

    if (errorOrResponse && typeof errorOrResponse.status === 'number') {
      if (errorOrResponse.status === 0) {
        errorType = 'NO_INTERNET';
      } else if (errorOrResponse.status === 400) {
        errorType = '400';
      } else if (errorOrResponse.status === 500) {
        errorType = '500';
      }
    }

    if (
      errorOrResponse?.message &&
      errorOrResponse.message.includes('Network request failed')
    ) {
      errorType = 'NO_INTERNET';
    }

    navigation.navigate('ErrorScreen', {errorType});
  }
}
