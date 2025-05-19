export const authReducerAction = loggedIn => ({
  type: 'SUCCESSFUL_LOGIN',
  payload: loggedIn,
});

export const userWelcomed = () => ({
  type: 'USER_WELCOMED',
});
