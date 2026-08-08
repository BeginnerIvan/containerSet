export default class Team {
    constructor() {
        this.members = new Set();
    }
    add(character){
        if(this.members.has(character)) {
            throw new Error("Ошибка");
        } else {
            this.members.add(character)
        }
    }
    addAll(...character) {
        for(const hero of character) {
            this.members.add(hero)
        }
    }
    
    toArray() {
        return Array.from(this.members);
    }
}
