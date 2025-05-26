export function handleAPIError(navigation: any, errorOrResponse: any) {
  if (navigation && typeof navigation.navigate === 'function') {
    let errorType = 'UNKNOWN';
    let message = '';
    let title = 'Something Went Wrong';
    let description =
      "We couldn't complete your request. Please try again later.";

    if (errorOrResponse && typeof errorOrResponse.status === 'number') {
      if (errorOrResponse.status === 0) {
        errorType = 'NO_INTERNET';
        title = 'No Internet Connection';
        description = 'Please check your internet connection and try again.';
      } else if (
        errorOrResponse.status >= 400 &&
        errorOrResponse.status < 500
      ) {
        errorType = '400';
        title = 'Unauthorized';
        description = 'You are not authorized to access this resource.';
      } else if (
        errorOrResponse.status >= 500 &&
        errorOrResponse.status < 600
      ) {
        errorType = '500';
        title = 'Server Error';
        description = 'A server error occurred. Please try again later.';
      }
    }

    if (
      errorOrResponse?.message &&
      errorOrResponse.message.includes('Network request failed')
    ) {
      errorType = 'NO_INTERNET';
      title = 'No Internet Connection';
      description = 'Please check your internet connection and try again.';
    }

    if (errorOrResponse?.message) {
      message = errorOrResponse.message;
      description = errorOrResponse.message;
    }

    //TODO error handling should also show toast message

    navigation.navigate('ErrorScreen', {
      errorType,
      message,
      title,
      description,
    });
  }
}
