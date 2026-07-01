

function sample(){
    const students=[
        {id:1,name:'siva'},
        {id:2,name:'ram'},
        {id:3,name:'rahul'}
    ];
    students.push({id:4,name:'kumar'});
    const names=students.map(st=>st.name);
    const ids=students.map(st=>st.id);
    const filtered=students.filter(st=>st.id>=2);
    const updated=students.map(st=>st.id===2?
        { ...st, name: 'ram kumar' }:st);
    const removed=students.filter(st=>st.id!==3);
    const created=students.concat({id:5,name:'suresh'});

    //updated if else 

        const updated2=students.map(st=>{
            if(st.id===1){
                return { ...st, name: 'suresh raj' };
            }
            return st;
        } );
       
        const newstudents=[...students,{id:6,name:'rajesh'}];
        const newstudent2=[...students,{id:7,name:'komban'}];

    console.log(students);
    console.log(names);
    console.log(ids);
    console.log(filtered);
    console.log(updated)
    console.log(removed);
     console.log(created);
    console.log(updated2);
        console.log(newstudents);
        console.log(newstudent2);
   
}
sample();