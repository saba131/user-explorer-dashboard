const loadButton = document.querySelector('#loadButton');
const statusParagraph = document.querySelector('#status');

const userList = document.querySelector('#userList');
const searchInput = document.querySelector('#searchInput');

const totalUsers = document.querySelector('#total');
const visibleUsers = document.querySelector('#visible') 

const themeButton = document.querySelector('#themeButton')

class User{
     constructor(id,name,email,city){
        this.id = id
        this.name = name
        this.email = email
        this.city = city
     };

     getInfo(){
        return `${this.name} - ${this.email}`
     };

     getLocation(){
        return `City: ${this.city}`
     };

};


const url = 'https://jsonplaceholder.typicode.com/users';


loadButton.addEventListener('click', async ()=>{
      statusParagraph.innerText = 'Loading users...'
      try{
         
        const res = await fetch(url);
        
          if(!res.ok){
            throw new Error('there was an error')

          }
          
          const data = await res.json()
          console.log(data)
         
          const users =[]
        
          for (let item of data){
             const user = new User(item.id,item.name,item.email,item.address.city)
             users.push(user)
            }
            
            userList.innerHTML = '';
          
            for (let user of users){
                const card = document.createElement('div');
                
                const name = document.createElement('h2');
                const email = document.createElement('p');
                
                const location = document.createElement('p');
                const removeButton = document.createElement('button');

                
                card.classList.add('user-card')
                name.innerText = user.name
                
                email.innerText = user.email
                location.innerText = user.getLocation()
                
                removeButton.classList.add('remove')
                removeButton.innerText ='remove'
                
                card.append(name,email,location,removeButton)
                userList.append(card)
                
            }
            filterUsers()
            
            console.log(users)
          

          statusParagraph.innerText = `users loaded: ${users.length}`
      }catch(error){
         console.log(error.message)
         statusParagraph.innerText = 'failed to load users'
      }
});


userList.addEventListener('click', (e)=>{
        const clickedElement = e.target;
        
        if(clickedElement.classList.contains('remove')){

            let card = clickedElement.parentElement;
            card.remove()
                 updateStats() 
        }           
   
})

function filterUsers() {
    const value = searchInput.value.trim().toLowerCase()
    const cards = document.querySelectorAll('.user-card')
    
    for(let card of cards){
        const nameValue = card.querySelector('h2').innerText.toLowerCase()
     
        if(nameValue.includes(value)){
         card.classList.remove('hidden')
    }else{
        card.classList.add('hidden')
    }
   
}
updateStats()
  
}

searchInput.addEventListener('input',(e)=>{
    filterUsers()
})

function updateStats(){
    const cards = document.querySelectorAll('.user-card')

    let visibleCount = 0;
    
    for(let card of cards){
        if(!card.classList.contains('hidden')){
            visibleCount += 1
        }
    }

    totalUsers.innerText = cards.length

    visibleUsers.innerText = visibleCount 


}

themeButton.addEventListener('click',()=>{
    const body = document.body;
    document.body.classList.toggle('dark')

    if(body.classList.contains('dark')){
            themeButton.innerText = 'Light Mode'
    }else{
         themeButton.innerText = 'Dark Mode'
    }
})


