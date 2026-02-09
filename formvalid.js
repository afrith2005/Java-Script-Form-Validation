function preview() {
    if (document.getElementById("one").value && document.getElementById("two").value && document.getElementById("four").value && document.getElementById("genmale").checked && document.getElementById("genfemale").checked && document.getElementById("first").checked  || document.getElementById("second").checked || document.getElementById("third").checked || document.getElementById("fourth").checked != "") {



        name = document.getElementById("one").value;
        previewname.innerText = name;

        mailid = document.getElementById("two").value;
        previewmailid.innerText = mailid;

        // password=document.getElementById("three").value;
        // previewpassword.innerText=password;
        dob = document.getElementById("four").value;
        previewdob.innerText = dob;

        gender = document.getElementsByName("gen");
        if (gender[0].checked == true) {
            v = document.getElementById("genmale").value;
            previewgender.innerText = v;
        } else {
            v = document.getElementById("genfemale").value;
            previewgender.innerText = v;
        }

        let checkbox = document.getElementsByClassName("course");
        let selected = [];
        let i = 0;
        while (i < checkbox.length) {
            if (checkbox[i].checked) {
                selected.push(checkbox[i].value);
            }
            i++;
        }
        document.getElementById("previewcourses").innerText = selected;
        
        // checkemail()

        if (document.getElementById("one").value != "" && document.getElementById("two").value != "" && document.getElementById("four").value != "" && (document.getElementById("genmale").checked != false || document.getElementById("genfemale").checked != false) && (document.getElementById("first").checked != false || document.getElementById("second").checked != false || document.getElementById("third").checked != false || document.getElementById("fourth").checked != false)) {           
            var disp = document.getElementById("content");
            disp.style.display="block";
        }


    } else {
        if (document.getElementById("one").value == "") {
            var b = document.getElementById("namemsg");
            b.textContent = "Enter Your Name!!!";
             b.style = "color:red";
        }
        if (document.getElementById("two").value == "") {
            var c = document.getElementById("mailmsg");
            c.textContent = "Enter Your Mailid!!!";
            c.style = "color:red";
        }
        // if (document.getElementById("three").value == "") {
        //     var d = document.getElementById("passwordmsg");
        //     d.textContent = "Required Error";
        //     d.style = "color:red";
        // }
        if (document.getElementById("four").value == "") {
            var e = document.getElementById("dobmsg");
            e.textContent = "Enter Your DateofBirth";
            e.style = "color:red";
        }
        if (document.getElementById("genmale").checked == false && document.getElementById("genfemale").checked == false) {
            var f = document.getElementById("genmsg");
            f.textContent = "Select Your Gender!!!";
            f.style = "color:red";

        }
        if (document.getElementById("first").checked == false && document.getElementById("second").checked == false && document.getElementById("third").checked == false && document.getElementById("fourth").checked == false) {
            var g = document.getElementById("coursemsg");
            g.textContent = "Select Your Courses!!!";
            g.style = "color:red";
        }
    }


}

function checkname() {
    if (document.getElementById("one").value != "") {
        var b = document.getElementById("namemsg");
        b.style.display = "none";
    } else {
         var b = document.getElementById("namemsg");
        b.textContent = "Enter Your Name!!!";
        b.style = "color:red";
    }
}

function checkemail(){
    var correct=document.getElementById("two");
    // alert(correct.checkValidity());
    if(correct.checkValidity()){
        var c = document.getElementById("mailmsg");
         c.style.display = "none";
    }else{
        var c = document.getElementById("mailmsg");
         c.textContent = "Enter a valid email!";
         c.style = "color:red";
    }
}

// function checkemail() {
//     if (document.getElementById("two").value != "") {
//         var c = document.getElementById("mailmsg");
//         c.style.display = "none";
//     } else {
//         var c = document.getElementById("mailmsg");
//         c.textContent = "Enter Your Mailid!!!";
//         c.style = "color:red";
//     }
// }

function checkdob() {
    if (document.getElementById("four").value != "") {
        var e = document.getElementById("dobmsg");
        e.style.display = "none";
    } else {
         var e = document.getElementById("dobmsg");
        e.textContent = "Enter Your DateofBirth";
        e.style = "color:red";
    }
}

function checkgender() {
    if (document.getElementById("genmale").checked == true || document.getElementById("genfemale").checked == true) {
        var f = document.getElementById("genmsg");
        f.style.display = "none";
    } else {
        var f = document.getElementById("genmsg");
        f.textContent = "Select Your Gender!!!";
        f.style = "color:red";
    }
}

function checkcourses() {
    if (document.getElementById("first").checked == true || document.getElementById("second").checked == true || document.getElementById("third").checked == true || document.getElementById("fourth").checked == true) {
        var g = document.getElementById("coursemsg");
        g.style.display = "none";
    } else {
        var g = document.getElementById("coursemsg");
        g.textContent = "Select Your Courses!!!";
        g.style = "color:red";
    }
}

function page() {
    window.location.href="form.html";

}

// function showcontent(){
//      var disp = document.getElementById("content");
//          disp.style.display="block";
// }
