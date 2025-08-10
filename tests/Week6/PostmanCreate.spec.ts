import { test, expect } from '@playwright/test';
import {request} from 'http'
const user='admin'
const pass="1io7Xr@hSN$S"
const credentials=`${user}:${pass}`
const basicAuth=btoa(credentials)

test.only ('Create a resources with servicenow',async({request})=>{




    const response=await request.post('https://dev277770.service-now.com/api/now/table/incident',{
        headers:{
            "Content-Type":"application/json",
            "Authorization":`Basic ${basicAuth}`, //Base64 -ASCII character
            
        },
        data:{
    "short_description": "Learning API"
        }
    })

    const resBody=await response.json()
    //console.log(resBody)
     //let id=resBody.result.sys_id

    //assertion
    const statusCode=response.status()
    expect(statusCode).toBe(201)

    expect(response.statusText()).toBe("Created")
})

test('Get a All Resources from incident table',async({request})=>{


    const response=await request.get('https://dev277770.service-now.com/api/now/table/incident/${id}',{

        headers:{
            "Content-Type":"application/json",
            "Authorization":`Basic ${basicAuth}`,  //Base64 -ASCII character
            
        }
    })

    const res=await response.json()
    console.log(res)
})