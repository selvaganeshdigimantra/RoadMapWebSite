import { ViewRoadmapModal } from '../../Modals';
import * as Actions from '../../Types/authTypes';

const viewRodmapReducer = (state = new ViewRoadmapModal(), action) => {
    switch (action.type) {
      case Actions.SET:
        return { ...state, ...action.payload };
      case Actions.LOADER:
        return { ...state, loader: action.payload };
      default:
        return state;
    }
  };
  
  export default viewRodmapReducer;
