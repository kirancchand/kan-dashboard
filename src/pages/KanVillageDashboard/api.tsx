import { ELASTIC_URL } from '../../http/constants'
export const ListUser=ELASTIC_URL+"/user/search_byFilter"
export const LISTUSERDATA=ELASTIC_URL+"/user/search_byFilterData"
export const INSERTUPLOADUSER=ELASTIC_URL+"/user/insert_uploaduser"
export const COUNTDUPLICATEBYID=ELASTIC_URL+"/user/count_OfDuplicateById"
export const GETAGEBARGRAPHDATA=ELASTIC_URL+"/user/getByAgeBarGraph"
export const DUPLICATEIDBYDETAILS=ELASTIC_URL+"/user/duplicateByIdDetails"

export const SearchAllUnit=ELASTIC_URL+"/master/searchall"
export const GETDISTRICT=ELASTIC_URL+"/master/getAllDistrict"
export const GETLOCALBODYBYDISTRICTANDTYPE=ELASTIC_URL+"/master/getLocalBodyByDistrictAndType"
export const GETWARDSBYLOCALBODY=ELASTIC_URL+"/master/getWardsByLocalBody"

export const LISTVILLAGEUSERDATA=ELASTIC_URL+"/villageuser/search_byFilterData"
export const GETVILLAGEDISTRICT=ELASTIC_URL+"/villagemaster/getAllDistrict"
export const GETVILLAGELOCALBODYBYDISTRICTANDTYPE=ELASTIC_URL+"/villagemaster/getLocalBodyByDistrictAndType"
export const GETBRANCHBYLOCALBODY=ELASTIC_URL+"/villagemaster/getBranchByLocalBody"
export const INSERTUPLOADVILLAGEUSER=ELASTIC_URL+"/villageuser/insert_uploaduser"





