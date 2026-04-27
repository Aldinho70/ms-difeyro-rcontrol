import axios from "axios";


export class APIUndeControlsa{
    sendData = async ( params ) => {
      try {
        const response = await axios.get(
          "https://gps.undercontrolsa.com/api/api_loc.php",
          {
            params
          }
        );
        
        if( response.data.success ){
          return true
        }else{
          return false
        }
      } catch (error) {
        console.error(error.response?.data || error.message);
      }
    };
}
