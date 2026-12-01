class User {
    constructor(nome, sobrenome) {
        this.nomecompleto = nome;
        this.saldo = 0
    }
}

const user1 =  new User ('Pedro', 'Campos')
const user2 =  new User ('Alberto', 'Couto')

console.log(user1.saldo)
