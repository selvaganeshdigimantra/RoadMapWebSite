const AuthReducerInitialState = {
  loggedIn: false,
  shouldWelcome: true,
};

export const authReducer = (state = AuthReducerInitialState, action) => {
  switch (action.type) {
    case 'SUCCESSFUL_LOGIN':
      return {
        ...state,
        loggedIn: action.payload,
      };
    case 'USER_WELCOMED':
      return {
        ...state,
        shouldWelcome: false,
      };
    default:
      return state;
  }
};
