import{test, expect} from '@playwright/test'


test('should be able to login using the API',async({request})=>{

 const response = await request.post(
   "https://qacart-todo.herokuapp.com/api/v1/users/login",
   {
     data: {
       email: "mayssasayadi@gmail.com",
       password: "123456789",
     },
   }
 );
 // extract item from response body
 const body= await response.json()
 const token = body.access_token;
 console.log(token)
// await expect(await response.ok()).toBeTruthy();
// await expect(await response.json()).toHaveProperty('firstName','Mayssa')
})