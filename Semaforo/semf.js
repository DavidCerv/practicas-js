
let statusSemaforo= ''
let isrunning=true

let fecha = new Date();
let minutos = fecha.getMinutes(); // Minutos (0-59)

let semaforoColors=['verde','amarillo','rojo']
let semaforoTime=[30,10,20]
let cs=0



async function procesoSemaforo() {
    console.log('Init')
    
    while(isrunning){
        fecha = new Date();
        minutos = fecha.getMinutes();
        
        console.log(semaforoColors[cs])
        await esperar(semaforoTime[cs]*100)
       
    
        cs++
        if(cs > 2){
            cs=0
        }
       if(minutos > 20 ){
        isrunning=false
       }
    
       
        
    }
}



function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

procesoSemaforo()