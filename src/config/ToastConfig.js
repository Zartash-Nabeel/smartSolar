import Toast from 'react-native-toast-message';
import MyToast from "../core/MyToast";


const toastConfig = {
  customSuccess: (props) => <MyToast type="customSuccess" {...props} />,
  customError: (props) => <MyToast type="customError" {...props} />,
  customWarning: (props) => <MyToast type="customWarning" {...props} />,
};

export default toastConfig;


export const showToast = (message, title, type) => {
    Toast.show({
      type: type || toastTypes.success,
      text1: title || (type === 'customSuccess' ? 'Success' : 'Error'),
      text2: message || (type === 'customSuccess' ? 'Operation completed successfully.' : 'Something went wrong.'),
    });
  };

  export const toastTypes = {
    success: 'customSuccess',
    error: 'customError',
    warning: 'customWarning',
  };