const daysTop = document.querySelector(".flip-digit__top__days");
const daysBottom = document.querySelector(".flip-digit__bottom__days");
const hoursTop = document.querySelector(".flip-digit__top__hours");
const hoursBottom = document.querySelector(".flip-digit__bottom__hours");
const minutesTop = document.querySelector(".flip-digit__top__minutes");
const minutesBottom = document.querySelector(".flip-digit__bottom__minutes");
const secondsTop = document.querySelector(".flip-digit__top__seconds");
const secondsBottom = document.querySelector(".flip-digit__bottom__seconds");


function iniciarCuentaRegresiva(fechaLanzamiento, onFinish) {
  const fechaFin = new Date(fechaLanzamiento).getTime();

  const intervalo = setInterval(() => {
    const ahora = Date.now();
    const restante = fechaFin - ahora;

    if (restante <= 0) {
      clearInterval(intervalo);
      daysTop.textContent = "00";
      daysBottom.textContent = "00";
      hoursTop.textContent = "00";
      hoursBottom.textContent = "00";
      minutesTop.textContent = "00";
      minutesBottom.textContent = "00";
      secondsTop.textContent = "00";
      secondsBottom.textContent = "00";
      if (onFinish) onFinish();
      return;
    }

    const dias = Math.floor(restante / (1000 * 60 * 60 * 24));
    const horas = Math.floor(
      (restante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutos = Math.floor((restante % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((restante % (1000 * 60)) / 1000);

    daysTop.textContent = dias.toString().padStart(2, "0");
    daysBottom.textContent = dias.toString().padStart(2, "0");
    hoursTop.textContent = horas.toString().padStart(2, "0");
    hoursBottom.textContent = horas.toString().padStart(2, "0");
    minutesTop.textContent = minutos.toString().padStart(2, "0");
    minutesBottom.textContent = minutos.toString().padStart(2, "0");
    secondsTop.textContent = segundos.toString().padStart(2, "0");
    secondsBottom.textContent = segundos.toString().padStart(2, "0");
  }, 1000);

  return intervalo;
}

iniciarCuentaRegresiva("2027-05-22T10:00:00", () => {
  console.log("Congratulations to me!");
});
