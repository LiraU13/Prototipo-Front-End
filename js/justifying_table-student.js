const teamMembers = [
    {
        num: "01",
        id: "2022IDGS003",
        absence_date: "25 - 26 Junio 2024",
        solicitude_date: "24/06/2024",
        request_date: "25/06/2024",
        status: "Aceptado",
        options: ["Cancelar", "Eliminar", "Detalles"],
    },
    {
        num: "02",
        id: "2022IDGS003",
        absence_date: "13 Junio 2024",
        solicitude_date: "13/06/2024",
        request_date: "13/06/2024",
        status: "Rechazado",
        options: ["Cancelar", "Eliminar", "Detalles"],
    },
    {
        num: "03",
        id: "2022IDGS003",
        absence_date: "05 - 10 Junio 2024",
        solicitude_date: "05/06/2024",
        request_date: "07/06/2024",
        status: "Cancelado",
        options: ["Cancelar", "Eliminar", "Detalles"],
    },
  ];
  
  let tableRowCount = document.getElementsByClassName("table-row-count");
  tableRowCount[0].innerHTML = `Total de ${teamMembers.length}`;
  
  let tableBody = document.getElementById("team-member-rows");
  
  const itemsOnPage = 4;
  
  const numberOfPages = Math.ceil(teamMembers.length / itemsOnPage);
  
  const start = new URLSearchParams(window.location.search).get("page") || 1;
  
  const mappedRecords = teamMembers.filter(
      (teamMember, i) =>
        (start - 1) * itemsOnPage < i + 1 && i + 1 <= start * itemsOnPage
      ).map((teamMember) => {
      return `<tr>
          <td>${teamMember.num}</td>
          <td class="team-member-profile">
              <span class="profile-info">
                  <span class="profile-info__alias">
                      ${teamMember.id}
                  </span>
              </span>
          </td>
          <td>${teamMember.absence_date}</td>
          <td>${teamMember.solicitude_date}</td>
          <td>${teamMember.request_date}</td>
          <td>
              <span class="status status--${teamMember.status}">
                  ${teamMember.status}
              </span>
          </td>
          <td>
          <div class="tags">
          ${teamMember.options.map(tag => {
            if (tag === "Detalles") {
              return `<a href="justifying_details-student.html?justificante_id=${teamMember.id}" class="tag tag--details"><i class='bx bx-detail'></i> ${tag}</a>`;
            } else if (tag === "Eliminar") {
              return `<button class="tag tag--reject" onclick="deleteJustificante('${teamMember.id}')"><i class='bx bx-trash'></i> ${tag}</button>`;
            } else if (tag === "Cancelar") {
               return `<button class="tag tag--cancel"><i class='bx bx-x-circle'></i> ${tag}</button>`; 
            } else {
              return `<span class="tag">${tag}</span>`;
            }
          }).join("")}
          </div>    
          </td>
      </tr>`; 
  });
  
  tableBody.innerHTML = mappedRecords.join("");
  
  function openJustificante(id) {
    const member = teamMembers.find(member => member.id === id);
    if (member) {
      member.status = "Aceptado";
      window.location.href = `justifying_details-student.html?justificante_id=${id}`;
    }
  }
  
  function deleteJustificante(id) {
    const index = teamMembers.findIndex(member => member.id === id);
    if (index !== -1) {
      teamMembers.splice(index, 1);
      renderTable();
    }
  }
  
  const appearanceCount = teamMembers.reduce((acc, member) => {
    acc[member.id] = (acc[member.id] || 0) + 1;
    return acc;
  }, {});
  
  const frequentMembers = teamMembers.filter(
    (member) => appearanceCount[member.id] >= 3
  );
  
  const groupedMembers = frequentMembers.reduce((acc, member) => {
    if (!acc[member.id]) {
      acc[member.id] = {
        name: member.name,
        id: member.id,
        count: 0,
        options: ["Seguimiento"],
      };
    }
    acc[member.id].count++;
    return acc;
  }, {});
  
  const groupedMembersArray = Object.values(groupedMembers);
  
  let tableBodyBackContainer2 = document.getElementById("team-member-rows-back-container2");
  
  const mappedRecordsBackContainer2 = groupedMembersArray.map((member) => {
    return `<tr>
          <td class="team-member-profile">
              <span class="profile-info">
                  <span class="profile-info__name">
                      ${member.name}
                  </span>
                  <span class=profile-info__alias>
                      ${member.id}
                  </span>
              </span>  
          </td>
          <td>${member.count}</td>
          <td>
          <span class="tags">
          ${member.options.map(tag => {
            if (tag === "Seguimiento") {
              return `<span class="tag tag--${tag}"><a href="individual_monitoring.html" style="color: black;">${tag}</a></span>`;
            } else {
              return `<span class="tag tag--${tag}">${tag}</span>`;
            }
          }).join("")}
      </span>
        </td>
      </tr>`;
  });
  
  tableBodyBackContainer2.innerHTML = mappedRecordsBackContainer2.join("");
  
  const pagination = document.querySelector(".pagination");
  
  const linkList = [];
  
  for (let i = 0; i < numberOfPages; i++) {
    const pageNumber = i + 1;
  
    linkList.push(
      `<li><a href="?page=${pageNumber}" ${
        pageNumber == start ? 'class="active"' : ""
      } title="page ${pageNumber}">${pageNumber}</a></li>`
    );
  }
  
  pagination.innerHTML = linkList.join("");
  