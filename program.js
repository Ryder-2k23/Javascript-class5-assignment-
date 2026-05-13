let text_input =  document.getElementById("textInput");
let printBtn = document.getElementById("printBtn");
let checkBtn = document.getElementById("checkBtn");
let result = document.getElementsByClassName("result_container");
let error_message = document.getElementsByClassName("error-messages");
       

let arr_of_items =[];
 

printBtn.addEventListener('click', function(){
    // let arranged_arr = arr_of_items.sort();
    let new_item = document.createElement("li");
    new_item.className="li-styling";
    new_item.innerHTML = text_input.value;
    result[0].appendChild(new_item);

    arr_of_items.push(text_input.value);


   
    // console.log(arr_of_items);
    // console.log(arranged_arr);
    
    
   

})


















checkBtn.addEventListener('click', function(){

    let arranged_arr = [...arr_of_items].sort();
    // console.log(arr_of_items);
    // console.log(arranged_arr);
    
    // if(arr_of_items !== arranged_arr){
    //     alert("Hmm, you encountered an error");
    // }


    if(arr_of_items[0] !== arranged_arr[0]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[0]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[0].style.color = 'red';
        // success !!
        // use this code to fix the other if statemnts
    }
     if(arr_of_items[1] !== arranged_arr[1]){
          let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[1]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[1].style.color = 'red';
        //  error_message[0].append(arr_of_items[1]+" is wrongly placed");
        // console.log(arr_of_items[1]+" is wrongly placed");
    }
     if(arr_of_items[2] !== arranged_arr[2]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[2]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[2].style.color = 'red';
        // console.log(arr_of_items[2]+" is wrongly placed");
    }
     if(arr_of_items[3] !== arranged_arr[3]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[3]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[3].style.color = 'red';
        // console.log(arr_of_items[3]+" is wrongly placed");
    }
     if(arr_of_items[4] !== arranged_arr[4]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[4]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[4].style.color = 'red';
        // console.log(arr_of_items[4]+" is wrongly placed");
    }
     if(arr_of_items[5] !== arranged_arr[5]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[5]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[5].style.color = 'red';
        // console.log(arr_of_items[5]+" is wrongly placed");
    }
     if(arr_of_items[6] !== arranged_arr[6]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[6]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[6].style.color = 'red';
        // console.log(arr_of_items[6]+" is wrongly placed");
    }
     if(arr_of_items[7] !== arranged_arr[7]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[7]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[7].style.color = 'red';
        // console.log(arr_of_items[7]+" is wrongly placed");
    }
     if(arr_of_items[8] !== arranged_arr[8]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[8]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[8].style.color = 'red';
        // console.log(arr_of_items[8]+" is wrongly placed");
    }
     if(arr_of_items[9] !== arranged_arr[9]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[9]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[9].style.color = 'red';
        // console.log(arr_of_items[9]+" is wrongly placed");
    }
     if(arr_of_items[10] !== arranged_arr[10]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[10]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[10].style.color = 'red';
        // console.log(arr_of_items[10]+" is wrongly placed");
    }
     if(arr_of_items[11] !== arranged_arr[11]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[11]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[11].style.color = 'red';
        // console.log(arr_of_items[11]+" is wrongly placed");
    }
     if(arr_of_items[12] !== arranged_arr[12]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[12]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[12].style.color = 'red';
        // console.log(arr_of_items[12]+" is wrongly placed");
    }
     if(arr_of_items[13] !== arranged_arr[13]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[13]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[13].style.color = 'red';
        // console.log(arr_of_items[13]+" is wrongly placed");
    }
     if(arr_of_items[14] !== arranged_arr[14]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[14]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[14].style.color = 'red';
        // console.log(arr_of_items[14]+" is wrongly placed");
    }
     if(arr_of_items[15] !== arranged_arr[15]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[15]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[15].style.color = 'red';
        // console.log(arr_of_items[15]+" is wrongly placed");
    }
     if(arr_of_items[16] !== arranged_arr[16]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[16]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[16].style.color = 'red';
        // console.log(arr_of_items[16]+" is wrongly placed");
    }
     if(arr_of_items[17] !== arranged_arr[17]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[17]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[17].style.color = 'red';
        // console.log(arr_of_items[17]+" is wrongly placed");
    }
     if(arr_of_items[18] !== arranged_arr[18]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[18]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[18].style.color = 'red';
        // console.log(arr_of_items[18]+" is wrongly placed");
    }
     if(arr_of_items[19] !== arranged_arr[19]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[19]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[19].style.color = 'red';
        // console.log(arr_of_items[19]+" is wrongly placed");
    }
     if(arr_of_items[20] !== arranged_arr[20]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[20]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[20].style.color = 'red';
        // console.log(arr_of_items[20]+" is wrongly placed");
    }
     if(arr_of_items[21] !== arranged_arr[21]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[21]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[21].style.color = 'red';
        // console.log(arr_of_items[21]+" is wrongly placed");
    }
     if(arr_of_items[22] !== arranged_arr[22]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[22]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[22].style.color = 'red';
        // console.log(arr_of_items[22]+" is wrongly placed");
    }
     if(arr_of_items[23] !== arranged_arr[23]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[23]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[23].style.color = 'red';
        // console.log(arr_of_items[23]+" is wrongly placed");
    }
     if(arr_of_items[24] !== arranged_arr[24]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[24]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[24].style.color = 'red';
        // console.log(arr_of_items[24]+" is wrongly placed");
    }
     if(arr_of_items[25] !== arranged_arr[25]){
        let error_item = document.createElement('li');
        error_item.innerHTML= arr_of_items[25]+" is wrongly placed";
        error_message[0].appendChild(error_item);

        let error1 = document.querySelectorAll('.li-styling'); 
        error1[25].style.color = 'red';
        // console.log(arr_of_items[25]+" is wrongly placed");
    }

   function correct(){
        if(error_message[0].innerHTML==''){
            alert("Congratulations! You passed the test");
        }
   }
   correct();
})