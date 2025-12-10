const teamMembers = [
  {
    student: "Miguel Lopéz",
    student_id: "2022IDGS003",
    absence_date: "25 - 26 Junio 2024",
    solicitude_date_student: "24/06/2024",
    tutor: "Ing. Enrique Sarabia",
    tutor_id: "2015DTICS153",
    answer_tutor: "Aceptado",
    solicitude_date_tutor: "25/06/2024",
    status: "Nuevo",
    options: ["Aceptar", "Rechazar", "Detalles"],
  },
  {
    student: "Natalia Cortés",
    student_id: "2022IDGS006",
    absence_date: "02 Junio 2024",
    solicitude_date_student: "02/06/2024",
    tutor: "Ing. Laura Pérez",
    tutor_id: "2023DTICS003",
    answer_tutor: "Aceptado",
    solicitude_date_tutor: "02/06/2024",
    status: "Visto",
    options: ["Aceptar", "Rechazar", "Detalles"],
  },
  {
    student: "Brian Huerta",
    student_id: "2022IDGS007",
    absence_date: "12 Junio 2024",
    solicitude_date_student: "13/06/2024",
    tutor: "Ing. María Gómez",
    tutor_id: "2023DTICS004",
    answer_tutor: "Aceptado",
    solicitude_date_tutor: "13/06/2024",
    status: "Visto",
    options: ["Aceptar", "Rechazar", "Detalles"],
  },
  {
    student: "Miguel Lopéz",
    student_id: "2022IDGS003",
    absence_date: "13 Junio 2024",
    solicitude_date_student: "13/06/2024",
    tutor: "Ing. Enrique Sarabia",
    tutor_id: "2015DTICS153",
    answer_tutor: "Rechazado",
    solicitude_date_tutor: "13/06/2024",
    status: "Visto",
    options: ["Aceptar", "Rechazar", "Detalles"],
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

          <td class="team-member-profile">
              <span class="profile-info">
                <span class="profile-info__name">
                    ${teamMember.student}
                </span>
                <span class=profile-info__alias>
                    ${teamMember.student_id}
                </span>
              </span>
          </td>
          <td>${teamMember.absence_date}</td>
          <td>${teamMember.solicitude_date_student}</td>

          <td class="team-member-profile">
              <span class="profile-info">
                <span class="profile-info__name">
                    ${teamMember.tutor}
                </span>
                <span class=profile-info__alias>
                    ${teamMember.tutor_id}
                </span>
              </span>
          </td>
          <td>
            <span class="status status--${teamMember.answer_tutor}">
                  ${teamMember.answer_tutor}
            </span>
          </td>
          <td>${teamMember.solicitude_date_tutor}</td>

          <td>
              <span class="status status--${teamMember.status}">
                  ${teamMember.status}
              </span>
          </td>

          <td>
            <div class="tags">
            ${teamMember.options.map(tag => {
              if (tag === "Detalles") {
                return `<a href="justifying_details-principal.html" class="tag tag--details"><i class='bx bx-detail'></i> ${tag}</a>`;
              } else if (tag === "Aceptar") {
                return `<button class="tag tag--accept"><i class='bx bx-check'></i> ${tag}</button>`;
              } else if (tag === "Rechazar") {
                return `<button class="tag tag--reject"><i class='bx bx-x'></i> ${tag}</button>`;
              } else {
                return `<span class="tag">${tag}</span>`;
              }
            }).join("")}
            </div>    
          </td>
      </tr>`; 
  });
  
  tableBody.innerHTML = mappedRecords.join("");
  
  function openJustificante(student_id) {
    const member = teamMembers.find(member => member.student_id === student_id);
    if (member) {
      window.location.href = `justifying_details-principal.html?justificante_id=${student_id}`;
    }
  }

  const frequentMembers = teamMembers.filter(
    (member) => appearanceCount[member.id] >= 3
  );
  
  const groupedMembersArray = Object.values(groupedMembers);
  
  let tableBodyBackContainer2 = document.getElementById("team-member-rows-back-container2");
  
 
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
  