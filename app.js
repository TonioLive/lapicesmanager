const state = {
  role: localStorage.getItem('lm_role') || null,
  view: localStorage.getItem('lm_view') || 'dashboard',
  selectedStudentId: 's1',
  search: ''
};

const schools = [
  {id:'ga', name:'Lápices General Avilés', short:'GA', address:'General Avilés, 54'},
  {id:'rn', name:'Lápices Río Nervión', short:'RN', address:'Río Nervión, 21'},
  {id:'fc', name:'Lápices Fernando el Católico', short:'FC', address:'Fernando el Católico, 76'},
  {id:'vb', name:'Lápices Vicente Branchat', short:'VB', address:'Vicente Branchat, 5'},
  {id:'benicalap', name:'Lápices Benicalap', short:'Benicalap', address:'Benicalap'},
  {id:'minipoli', name:'Lápices Minipoli', short:'Minipoli', address:'Minipoli'},
  {id:'pobla', name:'Lápices Pobla de Farnals', short:'Pobla', address:'Pobla de Farnals'}
];

const classrooms = [
  {id:'a1', school:'ga', name:'Aula 2-3 A', age:'2-3 años', teacher:'Susana', capacity:20},
  {id:'a2', school:'ga', name:'Aula 1-2 B', age:'1-2 años', teacher:'Paula', capacity:18},
  {id:'a3', school:'rn', name:'Aula 2-3 A', age:'2-3 años', teacher:'Laura', capacity:20},
  {id:'a4', school:'fc', name:'Segundo ciclo 4 años', age:'4 años', teacher:'Neus', capacity:22},
  {id:'a5', school:'vb', name:'Aula 0-1', age:'0-1 años', teacher:'Maca', capacity:12},
  {id:'a6', school:'benicalap', name:'Aula 2-3 C', age:'2-3 años', teacher:'Marta', capacity:20}
];

const students = [
  {id:'s1', name:'Martín García López', born:'2023-04-12', school:'ga', classroom:'a1', status:'Activo', allergies:'Sin alergias', family:'Familia García', comedor:true, matinera:false, tarde:true},
  {id:'s2', name:'Lucía Pérez Vidal', born:'2023-01-20', school:'ga', classroom:'a1', status:'Activo', allergies:'Alergia al huevo', family:'Familia Pérez', comedor:true, matinera:true, tarde:false},
  {id:'s3', name:'Hugo Martínez Ruiz', born:'2023-08-02', school:'ga', classroom:'a1', status:'Activo', allergies:'Sin alergias', family:'Familia Martínez', comedor:false, matinera:false, tarde:false},
  {id:'s4', name:'Sofía Navarro Gil', born:'2022-11-17', school:'rn', classroom:'a3', status:'Activo', allergies:'Intolerancia lactosa', family:'Familia Navarro', comedor:true, matinera:false, tarde:false},
  {id:'s5', name:'Leo Ferrer Soler', born:'2021-05-30', school:'fc', classroom:'a4', status:'Activo', allergies:'Sin cerdo', family:'Familia Ferrer', comedor:true, matinera:true, tarde:true},
  {id:'s6', name:'Emma Torres Pastor', born:'2024-02-06', school:'vb', classroom:'a5', status:'Activo', allergies:'Sin alergias', family:'Familia Torres', comedor:true, matinera:false, tarde:false}
];

const attendance = [
  {student:'s1', present:true, comedor:true, matinera:false, tarde:true, entry:'09:08', food:'Bien', nap:'45 min', mood:'Contento'},
  {student:'s2', present:true, comedor:true, matinera:true, tarde:false, entry:'08:12', food:'Muy bien', nap:'30 min', mood:'Tranquila'},
  {student:'s3', present:false, comedor:false, matinera:false, tarde:false, entry:'-', food:'No comedor', nap:'-', mood:'Ausente'},
  {student:'s4', present:true, comedor:true, matinera:false, tarde:false, entry:'09:15', food:'Regular', nap:'60 min', mood:'Cansada'},
  {student:'s5', present:true, comedor:true, matinera:true, tarde:true, entry:'08:04', food:'Bien', nap:'No aplica', mood:'Participativo'},
  {student:'s6', present:true, comedor:true, matinera:false, tarde:false, entry:'09:25', food:'Poco', nap:'80 min', mood:'Contenta'}
];

const menus = [
  {date:'Hoy', first:'Arroz con verduras', second:'Pescado al horno', dessert:'Fruta de temporada', snack:'Yogur y galletas'},
  {date:'Mañana', first:'Crema de calabacín', second:'Tortilla francesa con ensalada', dessert:'Plátano', snack:'Bocadillo pequeño'},
  {date:'Miércoles', first:'Lentejas estofadas', second:'Pollo al horno', dessert:'Manzana', snack:'Leche y cereales'}
];

const objectives = [
  {student:'s1', name:'Participa en la asamblea', area:'Social', status:'En proceso', note:'Cada vez se anima más a responder.'},
  {student:'s1', name:'Autonomía en comida', area:'Autonomía', status:'Conseguido', note:'Come con poca ayuda.'},
  {student:'s1', name:'Reconoce colores básicos', area:'Cognitivo', status:'Conseguido', note:'Reconoce rojo, azul y amarillo.'},
  {student:'s2', name:'Control de esfínteres', area:'Autonomía', status:'Necesita refuerzo', note:'Seguimiento diario.'},
  {student:'s5', name:'Usa frases cortas en inglés', area:'Inglés', status:'En proceso', note:'Responde con I like / I don’t like.'}
];

const announcements = [
  {title:'Actividad con agua', target:'Aula 2-3 A · GA', author:'Susana', text:'Mañana haremos una actividad sensorial con agua. Traed una muda extra.', important:true},
  {title:'Salida al CEIP Cervantes', target:'Clases de 2 años', author:'Coordinación', text:'Recordamos entregar la autorización firmada para la visita al colegio.', important:true},
  {title:'Menú mensual disponible', target:'Todas las familias', author:'Cocina', text:'Ya está publicado el menú de junio en el apartado comedor.', important:false}
];

const documents = [
  {title:'Autorización salida CEIP Cervantes', type:'PDF', target:'2 años', author:'Administración', date:'02/06/2026'},
  {title:'Menú junio', type:'PDF', target:'Todas las familias', author:'Cocina', date:'01/06/2026'},
  {title:'Normas de inicio de curso', type:'PDF', target:'Todas las escuelas', author:'Dirección', date:'20/05/2026'}
];

const messages = [
  {from:'Familia García', to:'Susana', subject:'Descanso de Martín', text:'Buenos días, hoy Martín ha dormido poco. Si lo notáis cansado, podéis dejarlo descansar un poco antes.', unread:true},
  {from:'Susana', to:'Familia Pérez', subject:'Autorización pendiente', text:'Buenos días, os recordamos que falta entregar la autorización firmada para la salida.', unread:false},
  {from:'Cocina', to:'Coordinación GA', subject:'Menú especial', text:'Confirmad si Lucía mantiene menú sin huevo esta semana.', unread:true}
];

const leads = [
  {name:'Familia Roca', child:'Niña · nacida en 2024', center:'Benicalap', channel:'Instagram', status:'Visita programada', next:'05/06/2026'},
  {name:'Familia Campos', child:'Niño · 2 años', center:'GA', channel:'Web', status:'Contactado', next:'Llamar mañana'},
  {name:'Familia Domínguez', child:'Bebé · 8 meses', center:'RN', channel:'Recomendación', status:'Nuevo contacto', next:'Enviar información'}
];

const nav = {
  familias: [
    ['dashboard','🏠','Inicio'],['agenda','📒','Agenda'],['comedor','🍽️','Comedor'],['announcements','📢','Comunicados'],['messages','💬','Mensajes'],['documents','📄','Documentos'],['calendar','🗓️','Calendario'],['profile','👤','Mi perfil']
  ],
  personal: [
    ['dashboard','🏠','Panel'],['attendance','✅','Pasar lista'],['agenda-admin','📒','Agenda diaria'],['students','👶','Alumnos'],['families','👨‍👩‍👧','Familias'],['objectives','🎯','Objetivos'],['announcements','📢','Comunicados'],['messages','💬','Mensajes'],['documents','📄','Documentos'],['kitchen','🍲','Cocina'],['menus','🗓️','Menús'],['extras','💶','Extras'],['enrollment','📝','Matrículas'],['crm','📈','CRM'],['reports','📊','Informes'],['settings','⚙️','Configuración']
  ]
};

function schoolName(id){return schools.find(s=>s.id===id)?.short || id}
function classroomName(id){return classrooms.find(c=>c.id===id)?.name || id}
function student(id){return students.find(s=>s.id===id)}
function att(id){return attendance.find(a=>a.student===id)}
function setView(v){state.view=v;localStorage.setItem('lm_view',v);render()}
function setRole(r){state.role=r;state.view='dashboard';localStorage.setItem('lm_role',r);localStorage.setItem('lm_view','dashboard');render()}
function logout(){localStorage.removeItem('lm_role');localStorage.removeItem('lm_view');state.role=null;state.view='dashboard';render()}

function render(){
  const app = document.getElementById('app');
  if(!state.role){ app.innerHTML = login(); bindLogin(); return; }
  app.innerHTML = shell();
  bindApp();
}

function login(){
  return `<div class="login-page">
    <section class="login-hero">
      <div><div class="brand"><div class="logo">LM</div><div><h1>Lápices Manager</h1><small>CRM + agenda digital + gestión escolar</small></div></div>
      <h1>Una plataforma propia para Lápices.</h1>
      <p>Prototipo completo para visualizar la gestión de familias, alumnos, agenda diaria, comedor, cocina, extras, matrículas, CRM y documentos.</p></div>
      <div class="kpi-strip"><div class="kpi"><strong>2</strong><span>portales</span></div><div class="kpi"><strong>7</strong><span>escuelas</span></div><div class="kpi"><strong>16</strong><span>módulos</span></div><div class="kpi"><strong>5</strong><span>roles</span></div><div class="kpi"><strong>100%</strong><span>demo</span></div></div>
    </section>
    <section class="login-panel"><div class="login-card card">
      <h2>Entrar al prototipo</h2><p class="muted">Elige una vista para probar la plataforma.</p>
      <div class="role-tabs">
        <button class="role-tab" data-role="familias"><strong>Web familias</strong><br><span class="mini">Agenda, comedor, comunicados y mensajes</span></button>
        <button class="role-tab" data-role="personal"><strong>Web personal</strong><br><span class="mini">Profesorado, cocina, dirección y administración</span></button>
      </div>
      <button class="btn" id="enterPersonal">Entrar como personal</button>
      <div class="demo-creds"><strong>Demo sin contraseña.</strong><br>Este prototipo usa datos ficticios y localStorage. Después se puede conectar a Supabase.</div>
    </div></section>
  </div>`;
}

function bindLogin(){
  document.querySelectorAll('[data-role]').forEach(b=>b.addEventListener('click',()=>setRole(b.dataset.role)));
  document.getElementById('enterPersonal').addEventListener('click',()=>setRole('personal'));
}

function shell(){
  const roleNav = nav[state.role];
  const title = pageTitle();
  return `<div class="mobile-top"><strong>Lápices Manager</strong><button class="btn secondary" onclick="logout()">Salir</button></div>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand"><div class="logo">LM</div><div><h1>Lápices Manager</h1><small>${state.role==='familias'?'Web familias':'Web personal'}</small></div></div>
      <div class="user-card"><strong>${state.role==='familias'?'Familia García':'Antonio / Dirección'}</strong><span>${state.role==='familias'?'Acceso familiar · Martín García':'Acceso total · Salzebso'}</span></div>
      <div class="nav-section">Menú</div>
      ${roleNav.map(n=>`<button class="nav-btn ${state.view===n[0]?'active':''}" data-view="${n[0]}"><span class="ico">${n[1]}</span>${n[2]}</button>`).join('')}
      <div class="sidebar-footer"><button class="nav-btn" onclick="logout()"><span class="ico">🚪</span>Salir</button></div>
    </aside>
    <main class="main"><div class="topbar"><div><h2>${title}</h2><p>${subtitle()}</p></div><div class="actions"><span class="pill">02/06/2026</span><button class="btn secondary" onclick="window.print()">Imprimir</button><button class="btn">Nuevo</button></div></div>${content()}</main>
  </div>`;
}

function bindApp(){
  document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
  document.querySelectorAll('[data-student]').forEach(b=>b.addEventListener('click',()=>{state.selectedStudentId=b.dataset.student;render()}));
}
function pageTitle(){
  const map = {dashboard:'Panel principal',agenda:'Agenda del alumno',comedor:'Comedor',announcements:'Comunicados',messages:'Mensajes privados',documents:'Documentos',calendar:'Calendario',profile:'Mi perfil',attendance:'Pasar lista', 'agenda-admin':'Agenda diaria', students:'Alumnos', families:'Familias', objectives:'Objetivos educativos', kitchen:'Panel de cocina', menus:'Calendario de menús', extras:'Extras y cobros', enrollment:'Matrículas y reservas', crm:'CRM de captación', reports:'Informes', settings:'Configuración'};
  return map[state.view] || 'Panel principal';
}
function subtitle(){return state.role==='familias'?'Información privada y actualizada de tu alumno.':'Gestión interna de escuelas, aulas, familias, cocina y administración.'}
function content(){
  if(state.role==='familias') return familyContent();
  return personalContent();
}

function familyContent(){
  const s = student(state.selectedStudentId); const a = att(s.id);
  const switcher = `<div class="actions" style="margin-bottom:18px">${students.slice(0,2).map(x=>`<button data-student="${x.id}" class="btn ${x.id===s.id?'':'secondary'}">${x.name.split(' ')[0]}</button>`).join('')}</div>`;
  if(state.view==='dashboard') return switcher + familyDashboard(s,a);
  if(state.view==='agenda') return switcher + familyAgenda(s,a);
  if(state.view==='comedor') return familyComedor(s,a);
  if(state.view==='announcements') return announcementsView(false);
  if(state.view==='messages') return messagesView(false);
  if(state.view==='documents') return documentsView(false);
  if(state.view==='calendar') return calendarView();
  if(state.view==='profile') return profileView(s);
  return familyDashboard(s,a);
}

function familyDashboard(s,a){
  return `<div class="grid cols-4">
    ${stat('Asistencia',a.present?'Ha venido':'No ha venido',a.present?'✅':'❌')}
    ${stat('Comedor',a.comedor?'Se queda a comer':'No comedor','🍽️')}
    ${stat('Estado',a.mood,'😊')}
    ${stat('Mensajes','1 nuevo','💬')}
  </div>
  <div class="grid cols-2" style="margin-top:18px">
    <div class="card"><h3>Agenda de hoy</h3><p><strong>${s.name}</strong> ${a.present?'ha asistido hoy a clase.':'no ha asistido hoy.'}</p><p>Hoy hemos trabajado los animales de la granja con canciones, tarjetas visuales y juego simbólico. En el patio hemos reforzado rutinas de autonomía.</p><div class="kpi-strip"><div class="kpi"><strong>${a.entry}</strong><span>entrada</span></div><div class="kpi"><strong>${a.food}</strong><span>comida</span></div><div class="kpi"><strong>${a.nap}</strong><span>descanso</span></div><div class="kpi"><strong>${a.tarde?'Sí':'No'}</strong><span>tarde</span></div><div class="kpi"><strong>${a.matinera?'Sí':'No'}</strong><span>matinera</span></div></div></div>
    <div class="card"><h3>Comunicados importantes</h3>${announcements.slice(0,2).map(annCard).join('')}</div>
  </div>
  <div class="grid cols-2" style="margin-top:18px"><div class="card"><h3>Menú de hoy</h3>${menuCard(menus[0])}</div><div class="card"><h3>Documentos recientes</h3>${documents.map(docCard).join('')}</div></div>`;
}

function familyAgenda(s,a){
  return `<div class="grid cols-2"><div class="card"><h3>Resumen diario</h3><div class="timeline"><div class="timeline-item"><strong>Entrada</strong><p class="muted">${a.entry} · ${a.present?'Entrada registrada correctamente':'Ausencia registrada'}</p></div><div class="timeline-item"><strong>Actividad de clase</strong><p class="muted">Animales de la granja, canciones, tarjetas visuales, juego simbólico y patio.</p></div><div class="timeline-item"><strong>Comedor</strong><p class="muted">${menus[0].first}, ${menus[0].second}. Ha comido: ${a.food}.</p></div><div class="timeline-item"><strong>Descanso</strong><p class="muted">${a.nap}</p></div></div></div><div class="card"><h3>Observación individual</h3><p>Hoy ${s.name.split(' ')[0]} ha participado mucho en la asamblea y ha mostrado interés por las canciones. Ha estado ${a.mood.toLowerCase()} durante la mañana.</p><div class="notice">Esta información es visible solo para la familia del alumno.</div></div></div>`;
}
function familyComedor(s,a){return `<div class="grid cols-2"><div class="card"><h3>Comedor de hoy</h3>${menuCard(menus[0])}<p><strong>Cómo ha comido:</strong> ${a.food}</p><p><strong>Observación:</strong> ${a.comedor?'Ha probado ambos platos y ha comido de forma adecuada.':'Hoy no se ha quedado a comer.'}</p></div><div class="card"><h3>Menú semanal</h3>${menus.map(menuCard).join('')}</div></div>`}
function calendarView(){return `<div class="grid cols-3">${menus.map(m=>`<div class="card"><h3>${m.date}</h3>${menuCard(m)}<span class="badge blue">Menú publicado</span></div>`).join('')}</div>`}
function profileView(s){return `<div class="card"><h3>Datos del alumno</h3><div class="form-grid"><div class="field"><label>Alumno</label><input value="${s.name}"></div><div class="field"><label>Escuela</label><input value="${schoolName(s.school)}"></div><div class="field"><label>Aula</label><input value="${classroomName(s.classroom)}"></div><div class="field"><label>Alergias</label><input value="${s.allergies}"></div><div class="field full"><label>Familia</label><input value="${s.family}"></div></div></div>`}

function personalContent(){
  const v=state.view;
  if(v==='dashboard') return personalDashboard();
  if(v==='attendance') return attendanceView();
  if(v==='agenda-admin') return agendaAdminView();
  if(v==='students') return studentsView();
  if(v==='families') return familiesView();
  if(v==='objectives') return objectivesView();
  if(v==='announcements') return announcementsView(true);
  if(v==='messages') return messagesView(true);
  if(v==='documents') return documentsView(true);
  if(v==='kitchen') return kitchenView();
  if(v==='menus') return menusView();
  if(v==='extras') return extrasView();
  if(v==='enrollment') return enrollmentView();
  if(v==='crm') return crmView();
  if(v==='reports') return reportsView();
  if(v==='settings') return settingsView();
  return personalDashboard();
}
function personalDashboard(){
  const present=attendance.filter(a=>a.present).length, comedor=attendance.filter(a=>a.comedor).length, mat=attendance.filter(a=>a.matinera).length, tarde=attendance.filter(a=>a.tarde).length;
  return `<div class="grid cols-4">${stat('Alumnos activos',students.length,'👶')}${stat('Presentes hoy',present,'✅')}${stat('Comedor hoy',comedor,'🍽️')}${stat('Extras hoy',mat+tarde,'💶')}</div>
  <div class="grid cols-2" style="margin-top:18px"><div class="card"><h3>Resumen por escuela</h3>${schoolSummary()}</div><div class="card"><h3>Tareas pendientes</h3><div class="list"><div class="list-item"><div><strong>3 agendas pendientes</strong><p>Faltan observaciones de aula antes de publicar.</p></div><span class="badge yellow">Hoy</span></div><div class="list-item"><div><strong>2 mensajes sin leer</strong><p>Familias y cocina han enviado avisos.</p></div><span class="badge blue">Nuevo</span></div><div class="list-item"><div><strong>1 autorización pendiente</strong><p>Salida CEIP Cervantes.</p></div><span class="badge red">Importante</span></div></div></div></div>
  <div class="grid cols-3" style="margin-top:18px"><div class="card"><h3>Cocina</h3><p>Total comensales de hoy: <strong>${comedor}</strong></p><p class="muted">Con alergias y dietas especiales destacadas.</p><button class="btn secondary" onclick="setView('kitchen')">Ver cocina</button></div><div class="card"><h3>CRM</h3><p><strong>${leads.length}</strong> familias interesadas activas.</p><button class="btn secondary" onclick="setView('crm')">Ver CRM</button></div><div class="card"><h3>Extras</h3><p>Matinera: <strong>${mat}</strong> · Tarde: <strong>${tarde}</strong></p><button class="btn secondary" onclick="setView('extras')">Ver extras</button></div></div>`;
}
function attendanceView(){return `<div class="card"><h3>Fichaje diario · Aula 2-3 A · GA</h3><div class="table-wrap"><table><thead><tr><th>Alumno</th><th>Asiste</th><th>Entrada</th><th>Comedor</th><th>Matinera</th><th>Tarde</th><th>Observaciones</th></tr></thead><tbody>${students.filter(s=>s.classroom==='a1').map(s=>{const a=att(s.id);return `<tr><td><strong>${s.name}</strong><br><span class="mini">${s.allergies}</span></td><td>${badge(a.present?'Sí':'No',a.present?'green':'red')}</td><td>${a.entry}</td><td>${badge(a.comedor?'Sí':'No',a.comedor?'blue':'gray')}</td><td>${badge(a.matinera?'Sí':'No',a.matinera?'purple':'gray')}</td><td>${badge(a.tarde?'Sí':'No',a.tarde?'yellow':'gray')}</td><td><input value="${a.mood}" style="width:100%;border:1px solid var(--border);border-radius:10px;padding:8px"></td></tr>`}).join('')}</tbody></table></div><p class="muted">En versión real, al guardar se actualizaría cocina, agenda familiar y extras mensuales.</p></div>`}
function agendaAdminView(){return `<div class="grid cols-2"><div class="card"><h3>Publicar agenda de aula</h3><div class="form-grid"><div class="field"><label>Escuela</label><select><option>GA</option><option>RN</option><option>FC</option></select></div><div class="field"><label>Aula</label><select><option>Aula 2-3 A</option></select></div><div class="field full"><label>Actividad realizada</label><textarea>Hoy hemos trabajado los animales de la granja con canciones, tarjetas visuales y juego simbólico.</textarea></div><div class="field"><label>Área</label><select><option>Actividad sensorial</option><option>Psicomotricidad</option><option>Inglés</option><option>Proyecto del mes</option></select></div><div class="field"><label>Publicar para</label><select><option>Toda la clase</option><option>Solo alumnos seleccionados</option></select></div></div><br><button class="btn">Publicar agenda</button></div><div class="card"><h3>Observaciones individuales</h3>${students.filter(s=>s.classroom==='a1').map(s=>`<div class="field"><label>${s.name}</label><textarea>${s.name.split(' ')[0]} ha participado de forma positiva durante la actividad.</textarea></div><br>`).join('')}</div></div>`}
function studentsView(){return `<div class="card"><div class="searchbar"><input placeholder="Buscar alumno, familia, aula o escuela..."><button class="btn">Buscar</button></div><div class="table-wrap"><table><thead><tr><th>Alumno</th><th>Escuela</th><th>Aula</th><th>Familia</th><th>Alergias</th><th>Estado</th></tr></thead><tbody>${students.map(s=>`<tr><td><strong>${s.name}</strong><br><span class="mini">Nacido: ${s.born}</span></td><td>${schoolName(s.school)}</td><td>${classroomName(s.classroom)}</td><td>${s.family}</td><td>${s.allergies.includes('Sin')?badge(s.allergies,'gray'):badge(s.allergies,'red')}</td><td>${badge(s.status,'green')}</td></tr>`).join('')}</tbody></table></div></div>`}
function familiesView(){return `<div class="grid cols-3">${students.map(s=>`<div class="card"><h3>${s.family}</h3><p><strong>Alumno:</strong> ${s.name}</p><p><strong>Escuela:</strong> ${schoolName(s.school)}</p><p><strong>Contacto:</strong> familia.demo@lapices.es · 600 000 000</p><button class="btn secondary">Abrir ficha</button></div>`).join('')}</div>`}
function objectivesView(){return `<div class="grid cols-2"><div class="card"><h3>Objetivos por alumno</h3>${objectives.map(o=>`<div class="list-item"><div><strong>${student(o.student).name}</strong><p>${o.name} · ${o.area}<br>${o.note}</p></div>${badge(o.status,o.status==='Conseguido'?'green':o.status==='Necesita refuerzo'?'red':'yellow')}</div>`).join('')}</div><div class="card"><h3>Crear/modificar objetivo</h3><div class="form-grid"><div class="field"><label>Alumno</label><select>${students.map(s=>`<option>${s.name}</option>`).join('')}</select></div><div class="field"><label>Área</label><select><option>Autonomía</option><option>Lenguaje</option><option>Social</option><option>Inglés</option><option>Motricidad</option></select></div><div class="field full"><label>Objetivo</label><input value="Expresa necesidades básicas"></div><div class="field"><label>Estado</label><select><option>No iniciado</option><option>En proceso</option><option>Conseguido</option><option>Necesita refuerzo</option></select></div><div class="field full"><label>Comentario</label><textarea></textarea></div></div><br><button class="btn">Guardar objetivo</button></div></div>`}
function announcementsView(admin){return `<div class="grid cols-2"><div class="card"><h3>${admin?'Crear comunicado':'Comunicados recibidos'}</h3>${admin?`<div class="form-grid"><div class="field"><label>Título</label><input value="Recordatorio importante"></div><div class="field"><label>Destinatarios</label><select><option>Toda la clase</option><option>Una escuela</option><option>Todas las escuelas</option></select></div><div class="field full"><label>Mensaje</label><textarea>Mañana los alumnos deben traer una muda extra.</textarea></div></div><br><button class="btn">Enviar comunicado</button>`:announcements.map(annCard).join('')}</div><div class="card"><h3>Historial</h3>${announcements.map(annCard).join('')}</div></div>`}
function messagesView(admin){return `<div class="grid cols-2"><div class="card"><h3>Bandeja de entrada</h3>${messages.map(m=>`<div class="list-item"><div><strong>${m.subject}</strong><p>De ${m.from} para ${m.to}<br>${m.text}</p></div>${m.unread?badge('Nuevo','blue'):badge('Leído','gray')}</div>`).join('')}</div><div class="card"><h3>Nuevo mensaje</h3><div class="form-grid"><div class="field"><label>Para</label><select><option>${admin?'Familia García':'Susana · Tutora'}</option><option>Coordinación</option></select></div><div class="field"><label>Alumno</label><select>${students.map(s=>`<option>${s.name}</option>`).join('')}</select></div><div class="field full"><label>Mensaje</label><textarea></textarea></div></div><br><button class="btn">Enviar mensaje</button></div></div>`}
function documentsView(admin){return `<div class="grid cols-2"><div class="card"><h3>${admin?'Subir documento':'Documentos disponibles'}</h3>${admin?`<div class="form-grid"><div class="field"><label>Título</label><input value="Autorización salida"></div><div class="field"><label>Visible para</label><select><option>Toda la clase</option><option>Una familia</option><option>Una escuela</option><option>Todas las escuelas</option></select></div><div class="field"><label>Tipo</label><select><option>PDF</option><option>Imagen</option><option>Circular</option></select></div><div class="field"><label>Archivo</label><input type="file"></div></div><br><button class="btn">Subir documento</button>`:documents.map(docCard).join('')}</div><div class="card"><h3>Biblioteca</h3>${documents.map(docCard).join('')}</div></div>`}
function kitchenView(){
 const rows=classrooms.map(c=>{const ss=students.filter(s=>s.classroom===c.id);const count=ss.filter(s=>att(s.id)?.comedor).length;const special=ss.filter(s=>!s.allergies.startsWith('Sin')).length;return `<tr><td><strong>${schoolName(c.school)}</strong></td><td>${c.name}</td><td>${count}</td><td>${count-special}</td><td>${special}</td><td>${ss.filter(s=>!s.allergies.startsWith('Sin')).map(s=>`${s.name}: ${s.allergies}`).join('<br>')||'—'}</td></tr>`}).join('');
 return `<div class="grid cols-4">${stat('Comensales',attendance.filter(a=>a.comedor).length,'🍽️')}${stat('Menús especiales',students.filter(s=>!s.allergies.startsWith('Sin')).length,'⚠️')}${stat('Escuelas',schools.length,'🏫')}${stat('Aulas',classrooms.length,'👥')}</div><div class="card" style="margin-top:18px"><h3>Comedor de hoy por escuela y aula</h3><div class="table-wrap"><table><thead><tr><th>Escuela</th><th>Aula</th><th>Total comedor</th><th>Menú normal</th><th>Especiales</th><th>Alergias/dietas</th></tr></thead><tbody>${rows}</tbody></table></div></div>`}
function menusView(){return `<div class="grid cols-2"><div class="card"><h3>Crear menú</h3><div class="form-grid"><div class="field"><label>Fecha</label><input type="date" value="2026-06-02"></div><div class="field"><label>Escuela</label><select><option>Todas</option>${schools.map(s=>`<option>${s.name}</option>`).join('')}</select></div><div class="field"><label>Primer plato</label><input value="Arroz con verduras"></div><div class="field"><label>Segundo plato</label><input value="Pescado al horno"></div><div class="field"><label>Postre</label><input value="Fruta de temporada"></div><div class="field"><label>Merienda</label><input value="Yogur y galletas"></div></div><br><button class="btn">Guardar menú</button></div><div class="card"><h3>Menús publicados</h3>${menus.map(menuCard).join('')}</div></div>`}
function extrasView(){return `<div class="card"><h3>Resumen de extras del mes</h3><div class="table-wrap"><table><thead><tr><th>Alumno</th><th>Matinera</th><th>Tarde</th><th>Comedor extra</th><th>Total servicios</th><th>Estado</th></tr></thead><tbody>${students.map(s=>{const a=att(s.id);const total=(a.matinera?1:0)+(a.tarde?1:0)+(!s.comedor&&a.comedor?1:0);return `<tr><td><strong>${s.name}</strong></td><td>${a.matinera?1:0}</td><td>${a.tarde?1:0}</td><td>${!s.comedor&&a.comedor?1:0}</td><td>${total}</td><td>${badge(total?'Pendiente':'Sin extras',total?'yellow':'gray')}</td></tr>`}).join('')}</tbody></table></div></div>`}
function enrollmentView(){return `<div class="grid cols-3"><div class="card"><h3>Reserva de plaza</h3><p>Gestión de preinscripciones, curso siguiente y pagos adelantados.</p><button class="btn">Nueva reserva</button></div><div class="card"><h3>Matrículas activas</h3><div class="num" style="font-size:34px;font-weight:900">${students.length}</div><p class="muted">Alumnos activos en el prototipo.</p></div><div class="card"><h3>Lista de espera</h3><div class="num" style="font-size:34px;font-weight:900">4</div><p class="muted">Pendiente de confirmar centro/aula.</p></div></div><div class="card" style="margin-top:18px"><h3>Estados de matrícula</h3><div class="table-wrap"><table><thead><tr><th>Familia</th><th>Alumno</th><th>Centro</th><th>Estado</th><th>Curso</th></tr></thead><tbody>${students.map(s=>`<tr><td>${s.family}</td><td>${s.name}</td><td>${schoolName(s.school)}</td><td>${badge('Matriculado','green')}</td><td>2025/2026</td></tr>`).join('')}</tbody></table></div></div>`}
function crmView(){return `<div class="grid cols-3">${leads.map(l=>`<div class="card"><h3>${l.name}</h3><p>${l.child}</p><p><strong>Centro:</strong> ${l.center}</p><p><strong>Canal:</strong> ${l.channel}</p><p><strong>Próxima acción:</strong> ${l.next}</p>${badge(l.status,l.status==='Nuevo contacto'?'blue':l.status==='Visita programada'?'green':'yellow')}</div>`).join('')}</div>`}
function reportsView(){return `<div class="grid cols-2"><div class="card"><h3>Informe diario</h3>${schoolSummary()}</div><div class="card"><h3>Exportaciones previstas</h3><div class="list"><div class="list-item"><strong>Excel de extras mensuales</strong>${badge('Pendiente','yellow')}</div><div class="list-item"><strong>PDF de agenda diaria</strong>${badge('Diseñado','blue')}</div><div class="list-item"><strong>Informe comedor por escuela</strong>${badge('Diseñado','blue')}</div></div></div></div>`}
function settingsView(){return `<div class="card"><h3>Configuración del sistema</h3><div class="form-grid"><div class="field"><label>Nombre de plataforma</label><input value="Lápices Manager"></div><div class="field"><label>Curso activo</label><input value="2025/2026"></div><div class="field"><label>Color principal</label><input value="#ff7a1a"></div><div class="field"><label>Modo</label><select><option>Prototipo local</option><option>Producción con Supabase</option></select></div></div></div>`}

function stat(label,num,ico){return `<div class="card stat"><div><div class="num">${num}</div><div class="label">${label}</div></div><div class="bubble">${ico}</div></div>`}
function badge(text,type='gray'){return `<span class="badge ${type}">${text}</span>`}
function annCard(a){return `<div class="list-item"><div><strong>${a.title}</strong><p>${a.text}<br><span class="mini">${a.target} · ${a.author}</span></p></div>${a.important?badge('Importante','red'):badge('Info','blue')}</div>`}
function docCard(d){return `<div class="list-item"><div><strong>${d.title}</strong><p>${d.type} · ${d.target}<br><span class="mini">${d.author} · ${d.date}</span></p></div><button class="btn secondary">Ver</button></div>`}
function menuCard(m){return `<div class="list-item"><div><strong>${m.date}</strong><p><b>1º:</b> ${m.first}<br><b>2º:</b> ${m.second}<br><b>Postre:</b> ${m.dessert}<br><b>Merienda:</b> ${m.snack}</p></div></div>`}
function schoolSummary(){return `<div class="table-wrap"><table><thead><tr><th>Escuela</th><th>Alumnos</th><th>Presentes</th><th>Comedor</th><th>Extras</th></tr></thead><tbody>${schools.map(sc=>{const ss=students.filter(s=>s.school===sc.id);const ids=ss.map(s=>s.id);const pres=attendance.filter(a=>ids.includes(a.student)&&a.present).length;const com=attendance.filter(a=>ids.includes(a.student)&&a.comedor).length;const ex=attendance.filter(a=>ids.includes(a.student)&&(a.matinera||a.tarde)).length;return `<tr><td><strong>${sc.short}</strong></td><td>${ss.length}</td><td>${pres}</td><td>${com}</td><td>${ex}</td></tr>`}).join('')}</tbody></table></div>`}

render();
