"use strict";

import { getSalesCoffee } from "./requirements.js";

const processSalesCoffee = async () => {

    try {
        const response = await getSalesCoffee();

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        let text = await response.text();

        const parser = new DOMParser();
        const datosXML = parser.parseFromString(text, "application/xml");

        let contenidoTabla = ``;
        let rows = datosXML.getElementsByTagName('row');
        for (let row of rows) {

            let filaTabla = `<tr>
                    <td class="border px-4 py-2">[HOUR_OF_DAY]</td>
                    <td class="border px-4 py-2">[CASH_TYPE]</td>
                    <td class="border px-4 py-2">[MONEY]</td>
                    <td class="border px-4 py-2">[COFFEE_NAME]</td>
                    <td class="border px-4 py-2">[TIME_OF_DAY]</td>
                    <td class="border px-4 py-2">[WEEKDAY]</td>
                    <td class="border px-4 py-2">[MONTH_NAME]</td>
                    <td class="border px-4 py-2">[WEEKDAYSORT]</td>
                    <td class="border px-4 py-2">[MONTHSORT]</td>
                    <td class="border px-4 py-2">[DATE]</td>
                    <td class="border px-4 py-2">[TIME]</td>
                </tr>`;

            const hour_of_day = row.getElementsByTagName("hour_of_day")[0].textContent;
            const cash_type = row.getElementsByTagName("cash_type")[0].textContent;
            const money = row.getElementsByTagName("money")[0].textContent;
            const coffee_name = row.getElementsByTagName("coffee_name")[0].textContent;
            const time_of_day = row.getElementsByTagName("Time_of_Day")[0].textContent;
            const weekday = row.getElementsByTagName("Weekday")[0].textContent;
            const month_name = row.getElementsByTagName("Month_name")[0].textContent;
            const weekdaysort = row.getElementsByTagName("Weekdaysort")[0].textContent;
            const monthsort = row.getElementsByTagName("Monthsort")[0].textContent;
            const date = row.getElementsByTagName("Date")[0].textContent;
            const time = row.getElementsByTagName("Time")[0].textContent;

            filaTabla = filaTabla.replaceAll("[HOUR_OF_DAY]", hour_of_day);
            filaTabla = filaTabla.replaceAll("[CASH_TYPE]", cash_type);
            filaTabla = filaTabla.replaceAll("[MONEY]", money);
            filaTabla = filaTabla.replaceAll("[COFFEE_NAME]", coffee_name);
            filaTabla = filaTabla.replaceAll("[TIME_OF_DAY]", time_of_day);
            filaTabla = filaTabla.replaceAll("[WEEKDAY]", weekday);
            filaTabla = filaTabla.replaceAll("[MONTH_NAME]", month_name);
            filaTabla = filaTabla.replaceAll("[WEEKDAYSORT]", weekdaysort);
            filaTabla = filaTabla.replaceAll("[MONTHSORT]", monthsort);
            filaTabla = filaTabla.replaceAll("[DATE]", date);
            filaTabla = filaTabla.replaceAll("[TIME]", time);

            /* 
            Usamos una variable para ir guardando cada fila, si lo hacemos directamente con
            cuerpoTabla.innerHTML += filaTabla la página no va a cargar o se demorará demasiado
            tiempo por la complejidad algorítmica de la operación, despues de tener todo el
            cotenido solo lo ponemos en cuerpoTabla.innerHTML y ya
            */
            contenidoTabla += filaTabla;
        }

        let cuerpoTabla = document.querySelector("#example tbody")
        cuerpoTabla.innerHTML = contenidoTabla;

        $('#example').DataTable();

    } catch (error) {
        alert(error.message);
    }
}


(() => {
    processSalesCoffee();
})();