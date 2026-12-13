fetch("https://randomuser.me/api/?results=9")
  .then(response => response.json())
  .then(data => {
    const people = data.results;
    console.log(people);

    const html = people
      .filter(person => person.dob.age >= 30)
      .map(person => `
        <div class="profile-card">
          <img src="${person.picture.large}" alt="${person.name.first} ${person.name.last}">
          <h3>${person.name.first} ${person.name.last}</h3>
          <p>Age: ${person.dob.age}</p>
          <p>Country: ${person.location.country}</p>
          <p class="email">Email: ${person.email}</p>
        </div>
      `)
      .join("");

    document.getElementById("people-list").innerHTML = html;
  });
