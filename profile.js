const userProfile = {
username: "coder99",
email: "coder99@example.com",
address: {
city: "San Francisco",
state: "CA",
zip: "94105"
    },
    hobbies: ["gaming", "hiking", "coding"]
};



const { username, email, address: { city } } = userProfile;


console.log(`User ${username} from ${city} can be reached at ${email}.`);