function recommendPerfume(){
    let gender = 
    document.getElementById("gender").value;

    let scent =
    document.getElementById("scent").value;

    let place = 
    document.getElementById("place").value;

   if(gender === "male" &&
       scent === "fresh" &&
       place === "school"){
        document.getElementById("perfumeName").textContent=
        "YSL Y EDP";

        document.getElementById("perfumeDescription").textContent =
"YSL Y EDP is a fresh and modern fragrance with notes of bergamot, ginger, and sage. It is easy to wear, not too strong, and perfect for school, daily activities, and casual occasions.";

        document.getElementById("perfumeImage").src=
        "perfume/Ysl y.jpeg";
       }
      else if(gender === "male" &&
        scent === "woody" &&
        place === "school"){

    document.getElementById("perfumeName").textContent =
    "Terre d'Hermes";

    document.getElementById("perfumeDescription").textContent =
    "Terre d'Hermes is a refined woody fragrance with fresh citrus notes. It is elegant, balanced, and suitable for everyday use, including school and casual activities.";

    document.getElementById("perfumeImage").src =
    "perfume/hermes.jpeg";
}

else if(gender === "male" &&
            scent === "fresh" &&
            place === "work"){

        document.getElementById("perfumeName").textContent =
        "Bleu de Chanel";

        document.getElementById("perfumeDescription").textContent =
"Bleu de Chanel is a sophisticated fragrance with a fresh and woody character. It gives a professional and confident impression, making it an excellent choice for work and formal situations.";

        document.getElementById("perfumeImage").src =
        "perfume/Chanel.jpg";
   
}
 else if(gender === "male" &&
            scent === "sweet" &&
            place === "date"){

        document.getElementById("perfumeName").textContent =
        "Le Beau Paradise Garden";

        document.getElementById("perfumeDescription").textContent =
        "Sweet and attractive.";

        document.getElementById("perfumeImage").src =
        "perfume/lebeau.jpeg";
}
else if(gender === "male" &&
            scent === "sweet" &&
            place === "night club"){

        document.getElementById("perfumeName").textContent =
        "Afnan 9PM";

        document.getElementById("perfumeDescription").textContent =
        "Strong and long lasting.";

        document.getElementById("perfumeImage").src =
        "perfume/9pm.jpeg";


} else if(gender === "male" &&
            scent === "woody" &&
            place === "night club"){

        document.getElementById("perfumeName").textContent =
        "Dior Sauvage";

        document.getElementById("perfumeDescription").textContent =
        "A strong woody fragrance with excellent projection and longevity. Perfect for parties and night club activities.";

        document.getElementById("perfumeImage").src =
        "perfume/sauvage.jpeg";
}  else if(gender === "female" &&
            scent === "fresh" &&
            place === "school"){

        document.getElementById("perfumeName").textContent =
        "Chance Eau Fraiche";

        document.getElementById("perfumeDescription").textContent =
        "A refreshing fragrance with citrus and floral notes. It is comfortable for daily wear and suitable for school life.";

        document.getElementById("perfumeImage").src =
        "perfume/chance.jpeg";
} else if(gender === "female" &&
            scent === "sweet" &&
            place === "date"){

        document.getElementById("perfumeName").textContent =
        "Miss Dior";

        document.getElementById("perfumeDescription").textContent =
        "A romantic and feminine fragrance with sweet floral notes. It is an excellent choice for dates and special occasions.";

        document.getElementById("perfumeImage").src =
        "perfume/missdior.jpeg";
    }

    else if(gender === "female" &&
            scent === "woody" &&
            place === "work"){

        document.getElementById("perfumeName").textContent =
        "Coco Mademoiselle";

        document.getElementById("perfumeDescription").textContent =
        "An elegant woody-floral fragrance that creates a mature and professional impression. Suitable for work and formal settings.";

        document.getElementById("perfumeImage").src =
        "perfume/coco.jpeg";
    }else if(gender === "male" &&
        scent === "sweet" &&
        place === "school"){

    document.getElementById("perfumeName").textContent =
    "Versace Eros";

    document.getElementById("perfumeDescription").textContent =
    "Versace Eros is a sweet and fresh fragrance with notes of mint, vanilla, and apple. It is youthful, energetic, and suitable for students who want a pleasant scent for school and everyday activities.";

    document.getElementById("perfumeImage").src =
    "perfume/eros.jpeg";
}else if(gender === "male" &&
        scent === "sweet" &&
        place === "work"){

    document.getElementById("perfumeName").textContent =
    "Prada L'Homme";

    document.getElementById("perfumeDescription").textContent =
    "Prada L'Homme is a clean and slightly sweet fragrance with iris and amber notes. It creates a professional, elegant, and friendly impression, making it an excellent choice for work and office environments.";

    document.getElementById("perfumeImage").src =
    "perfume/prada.jpeg";
}else if(gender === "male" &&
        scent === "fresh" &&
        place === "date"){

    document.getElementById("perfumeName").textContent =
    "Acqua di Gio Profondo";

    document.getElementById("perfumeDescription").textContent =
    "Acqua di Gio Profondo is a fresh and modern fragrance with marine and citrus notes. It feels clean, confident, and attractive, making it a great choice for dates and special moments.";

    document.getElementById("perfumeImage").src =
    "perfume/acqua.jpeg";
}else if(gender === "male" &&
        scent === "fresh" &&
        place === "night club"){

    document.getElementById("perfumeName").textContent =
    "Versace Dylan Blue";

    document.getElementById("perfumeDescription").textContent =
    "Versace Dylan Blue is a fresh and energetic fragrance with citrus, aquatic, and woody notes. Its strong performance and modern scent make it an excellent choice for night clubs, parties, and evening events.";

    document.getElementById("perfumeImage").src =
    "perfume/dylanblue.jpeg";
}else if(gender === "male" &&
        scent === "woody" &&
        place === "work"){

    document.getElementById("perfumeName").textContent =
    "Tom Ford Grey Vetiver";

    document.getElementById("perfumeDescription").textContent =
    "Tom Ford Grey Vetiver is a sophisticated woody fragrance with fresh vetiver and citrus notes. It creates a professional, confident, and elegant impression, making it ideal for work and business environments.";

    document.getElementById("perfumeImage").src =
    "perfume/greyvetiver.jpeg";
}else if(gender === "male" &&
        scent === "woody" &&
        place === "date"){

    document.getElementById("perfumeName").textContent =
    "Dior Homme Intense";

    document.getElementById("perfumeDescription").textContent =
    "Dior Homme Intense is a warm and elegant woody fragrance with iris and amber notes. Its smooth and sophisticated scent creates a romantic and memorable impression, making it perfect for dates and special evenings.";

    document.getElementById("perfumeImage").src =
    "perfume/diorhommeintense.jpeg";
}else if(gender === "female" &&
        scent === "sweet" &&
        place === "school"){

    document.getElementById("perfumeName").textContent =
    "Ariana Grande Cloud";

    document.getElementById("perfumeDescription").textContent =
    "Ariana Grande Cloud is a soft and sweet fragrance with vanilla and creamy notes. It is light, youthful, and comfortable to wear, making it a great choice for school and everyday activities.";

    document.getElementById("perfumeImage").src =
    "perfume/cloud.jpeg";
}
   

    else{
        alert("No recommendation found for this combination.");
    }
}

