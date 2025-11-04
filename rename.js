const translitMap = {
    'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'E', 'Ж': 'Zh', 'З': 'Z', 'И': 'I', 'Й': 'Y',
    'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U', 'Ф': 'F',
    'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Shch', 'Ы': 'Y', 'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya',
    'Ь': '', 'Ъ': '',
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'e', 'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y',
    'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f',
    'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ы': 'y', 'э': 'e', 'ю': 'yu', 'я': 'ya',
    'ь': '', 'ъ': ''
};

function transliterate(text) {
    return text.split('').map(c => translitMap[c] || c).join('');
}

function rename() {
    secondName_node.innerText = transliterate(secondName_node.innerText);
    name_node.innerText = transliterate(name_node.innerText);
    fatherName_node.innerText = transliterate(fatherName_node.innerText);
    year_node.innerText = transliterate(year_node.innerText);
    number_node.innerText = transliterate(number_node.innerText);
    issuedBy_node.innerText = transliterate(issuedBy_node.innerText);
}

const secondName_node = document.getElementById("secondName");
const name_node = document.getElementById("name");
const fatherName_node = document.getElementById("fatherName");
const year_node = document.getElementById("year");
const number_node = document.getElementById("number");
const issuedBy_node = document.getElementById("issuedBy");

document.getElementById("for_click").addEventListener("click", rename);
