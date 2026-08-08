import Team from '../choose-hero'

const hero1 = {
    name: 'Лучник'
}
const hero2 = {
    name: 'Воин'
}


test('add in team', () => {
    const team = new Team()
    team.add(hero1);
    expect(team.members.has(hero1)).toBe(true);
    expect(team.members.size).toBe(1);
})

test('check on duplicate', () => {
    const team = new Team()
    team.add(hero1);
    expect(() => team.add(hero1)).toThrow()
})

test('add all heroes', () => {
    const team = new Team()
    team.addAll(hero1,hero1,hero2);
    expect(team.members.size).toBe(2);
})

test('to array', () => {
    const team = new Team()
    team.addAll(hero1, hero2)
    const arr = team.toArray()
    expect(arr).toEqual([hero1,hero2])
})

