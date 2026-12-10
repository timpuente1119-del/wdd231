 const participantsOrignial =[
    {
        "name": "Tom Hurst",
        "level": "Local",
        "date":"March 1st",
        "nickname": "The Punisher"
    },
    {
        "name": "Bob Hurst",
        "level": "Local",
        "date":"March 1st",
        "nickname": "Bobinator"
    },
    {
        "name": "Michael Sine",
        "level": "Local",
        "date":"March 2nd",
        "nickname": "Obelisk Dude"
    },
    {
        "name": "Jack Bastiat",
        "level": "Local",
        "date":"March 2nd",
        "nickname": "Law Breaker"
    },
    {
        "name": "Tim Dike",
        "level": "Local",
        "date":"March 3rd",
        "nickname": "Pink Eyes"
    },
    {
        "name": "Mike Julian",
        "level": "State",
        "date":"May 4th",
        "nickname": "King Julian"
    },
    {
        "name": "Kyler Sky",
        "level": "State",
        "date":"May 5th",
        "nickname": "Sky Emperor"
    },
    {
        "name": "John Dukeman",
        "level": "State",
        "date":"May 5th",
        "nickname": "The Duke of Cards"
    },
    {
        "name": "Joe Stone",
        "level": "State",
        "date":"May 6th",
        "nickname": "The Next Joey"
    },
    {
        "name": "Bill Nox",
        "level": "State",
        "date":"May 7th",
        "nickname": "Knock Knock"
    },
    {
        "name": "George Henderson",
        "level": "National",
        "date":"June 1st",
        "nickname": "Scaly Duelist"
    },
    {
        "name": "Hilda Whitaker",
        "level": "National",
        "date":"June 1st",
        "nickname": "Boy Hater"
    },
    {
        "name": "Sarah Vox",
        "level": "National",
        "date":"June 2nd",
        "nickname": "Moxxy Vox"
    },
    {
        "name": "Tomieta Jones",
        "level": "National",
        "date":"June 3rd",
        "nickname": "Mad Winner"
    },
    {
        "name": "Rocky Roads",
        "level": "National",
        "date":"June 4th",
        "nickname": "Italian Stallion"
    }
]

const currentDuelists = JSON.parse(localStorage.getItem('newParticipants')) || [];

export const participants = [...participantsOrignial, ...currentDuelists];