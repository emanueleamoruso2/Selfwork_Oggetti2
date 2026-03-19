let rubrica = {
    'contacts': [
        {'nome': 'Nicola', 'telefono': '3331111111'},
        {'nome': 'Lorenzo', 'telefono': '3332222222'},
        {'nome': 'Paola', 'telefono': '3333333333'},
        {'nome': 'Jenny', 'telefono': '3334444444'}
    ],
    mostra_contatti: function() {
        this.contacts.forEach((obj, i) => {
            console.log(`La persona con indice ${i} ha nome ${obj.nome} e numero di telefono ${obj.telefono}`);
        });
    },
    mostra_singolo_contatto: function(name){
        let nomi= this.contacts.map((obj)=> obj.nome);
        if(nomi.includes(name)){
            this.contacts.filter((contact) => contact.nome === name).forEach((obj,i)=>{console.log(`La persona scelta ha nome ${obj.nome} e numero di telefono ${obj.telefono}. La sua posizione all'interno dell'array di oggetti contacts è ${i}`)});
        }
        else{
            console.log('Questo nome non fa parte dei contatti');
        }
    },
    rimuovi_contatto: function(name){
        let index= this.contacts.findIndex((obj)=> obj.nome===name)
        if(index!==-1){
            this.contacts.splice(index,1);
            console.log(`Contatto con ${name} rimosso`);
            this.contacts.forEach((obj)=> console.log(obj))
        }
        else{
            console.log('Questo nome non fa parte dei contatti. Non sarà rimosso nulla. La rubrica resta invariata');
            this.contacts.forEach((obj)=> console.log(obj));
        }
    },
    aggiungi_contatto: function(name,telefono){
    this.contacts.push({'nome':name,'telefono':telefono});
    this.contacts.forEach((obj)=> console.log(obj))
    }
};



// Crea un oggetto agenda con una proprietà che comprenda una lista di contatti con un nome e un numero di telefono, ed abbia diverse funzionalità tra cui:

//     mostrare tutti i contatti dell’agenda
//     mostrare un singolo contatto
//     eliminare un contatto dall’agenda
//     aggiungere un nuovo contatto

// Extra:

//     modificare un contatto esistente  
//     Se non riesci a fare l'extra in autonomia, puoi visionare il video-selfwork associato a questa esercitazione.

// rubrica.mostra_singolo_contatto("Giacomo");
// rubrica.mostra_singolo_contatto('Marco');
// rubrica.mostra_singolo_contatto('Lorenzo');
// rubrica.rimuovi_contatto("Paola23");
rubrica.aggiungi_contatto('Vittorio',333444556);
