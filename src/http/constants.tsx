//live
// export const BASE_URL = 'http://3.23.103.50:8084'
// export const DEV_URL = 'http://3.23.103.50:5000'
// export const ADMIN_URL = "http://3.23.103.50:8070"
// export const PLANT_API_URL = 'http://3.23.103.50:5000'
////local
// export const BASE_URL = 'http://localhost:8084'
// export const DEVURL = 'http://localhost:8080';
// export const DEV_URL = 'http://localhost:5000'
// export const ADMIN_URL = "http://localhost:8070"
// export const PLANT_API_URL = 'http://localhost:5000'
// export const ELASTIC_URL = 'http://localhost:9201'
// export const VILLAGE_URL = 'http://localhost:5001'

export const BASE_URL = process.env.REACT_APP_AUTH_URL!;
export const DEVURL = process.env.REACT_APP_KEYCLOAK_URL!;
export const DEV_URL = process.env.REACT_APP_DEV_URL!;
export const ADMIN_URL = process.env.REACT_APP_ADMIN_URL!;
export const PLANT_API_URL = process.env.REACT_APP_PLANT_URL!;
export const ELASTIC_URL = process.env.REACT_APP_ELASTIC_URL!;
export const VILLAGE_URL = process.env.REACT_APP_VILLAGE_URL!;

export const GET_MASTER_DATA = ADMIN_URL + '/keyValue';
export const MASTER_API = ADMIN_URL + '/master';




