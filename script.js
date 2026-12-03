$(function () {
    let beginner = [
        ["apple", "яблуко"],
        ["book", "книга"],
        ["water", "вода"],
        ["house", "будинок"],
        ["friend", "друг"],
        ["sun", "сонце"],
        ["school", "школа"],
        ["flower", "квітка"],
        ["always", "завжди"],
        ["night", "ніч"]
    ];
    let intermediate = [
        ["journey", "подорож"],
        ["weather", "погода"],
        ["knowledge", "знання"],
        ["experience", "досвід"],
        ["decision", "рішення"],
        ["success", "успіх"],
        ["health", "здоров'я"],
        ["freedom", "свобода"],
        ["future", "майбутнє"],
        ["mistake", "помилка"]
    ];
    let advanced = [
        ["responsibility", "відповідальність"],
        ["consequence", "наслідок"],
        ["consciousness", "свідомість"],
        ["uncertainty", "невизначеність"],
        ["perseverance", "наполегливість"],
        ["independence", "незалежність"],
        ["contradiction", "суперечність"],
        ["accountability", "підзвітність"],
        ["vulnerability", "вразливість"],
        ["sustainability", "сталість"]
    ];
    let words = [];
    let current = 0, correct = 0, wrong = 0;
    let answers = [];

    function start() {
        let difficulty = $("input[name='difficulty']:checked").val();
        switch (difficulty) {
            case "intermediate": words = intermediate.slice(); break;
            case "advanced": words = advanced.slice(); break;
            default: words = beginner.slice();
        }
        $("#modal").hide();
        for (let i = words.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            let temp = words[i];
            words[i] = words[j];
            words[j] = temp;
        }
        current = 0;
        correct = 0;
        wrong = 0;
        answers = [];
        updateStatistics();
        showCard();
    }

    function showCard() {
        $("#card").text(words[current][0]);
        $("#step").text((current + 1) + "/" + words.length);
        $("#prev").prop("disabled", current === 0);
        $("#next").prop("disabled", current === words.length - 1);
        $("#message").removeClass("correct wrong").text("");
        $("#answer").val("").prop("disabled", false);
        $("#card").css("background-color", "white");
        if (answers[current] !== undefined) {
            $("#answer").val(answers[current]).prop("disabled", true);
            showFeedback(answers[current] === words[current][1]);
        }
    }

    function updateStatistics() {
        $("#correct").text(correct);
        $("#wrong").text(wrong);
        $("#result").prop("disabled", correct + wrong !== words.length);
    }

    function showFeedback(isCorrect) {
        if (isCorrect) {
            $("#message").removeClass("wrong").addClass("correct").text("Правильно!");
            $("#card").css("background-color", "#e4f8e4");
        } else {
            $("#message").removeClass("correct").addClass("wrong")
                .text("Правильний переклад: " + words[current][1]);
            $("#card").css("background-color", "#ffe4e4");
        }
    }

    function normalizeAnswer(answer) {
        return answer.trim().toLowerCase().replace(/[’ʼ]/g, "'").replace(/ +/g, " ");
    }

    function checkAnswer() {
        if (answers[current] !== undefined) return;
        let answer = normalizeAnswer($("#answer").val());
        if (!/^[а-яіїєґ'’ʼ -]+$/i.test(answer) || !/[а-яіїєґ]/i.test(answer)) {
            $("#message").removeClass("correct").addClass("wrong")
                .text("Введіть переклад українськими літерами!");
            $("#answer").focus();
            return;
        }
        answers[current] = answer;
        let isCorrect = answer === words[current][1];
        if (isCorrect) correct++;
        else wrong++;
        showFeedback(isCorrect);
        $("#answer").prop("disabled", true);
        updateStatistics();
        if (correct + wrong === words.length) showResult();
    }

    function showResult() {
        let percent = Math.round(correct / words.length * 100);
        let level;
        if (percent >= 90) level = "Високий";
        else if (percent >= 70) level = "Достатній";
        else if (percent >= 50) level = "Середній";
        else level = "Початковий";
        $("#level").text("Правильних відповідей: " + correct + "/" + words.length +
            " (" + percent + "%). Рівень: " + level);
        $("#summaryWrong").text("Неправильних відповідей: " + wrong);
        $("#newDifficulty").val($("input[name='difficulty']:checked").val());
        $("#modal").show();
        $("#modalTitle").focus();
    }

    $("input[name='difficulty']").on("change", function () {
        start();
        $("#answer").focus();
    });
    $("#card").on("click", checkAnswer);
    $("#answer").on("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            if (!event.repeat) checkAnswer();
        }
    });
    $("#prev").on("click", function () {
        if (current > 0) { current--; showCard(); }
    });
    $("#next").on("click", function () {
        if (current < words.length - 1) { current++; showCard(); }
    });
    $("#result").on("click", showResult);
    $("#close").on("click", function () {
        $("#modal").hide();
        $("#result").focus();
    });
    $("#restart").on("click", function () {
        $("#modal").hide();
        start();
        $("#answer").focus();
    });
    $("#changeDifficulty").on("click", function () {
        let difficulty = $("#newDifficulty").val();
        $("input[name='difficulty']").filter(function () {
            return $(this).val() === difficulty;
        }).prop("checked", true);
        start();
        $("#answer").focus();
    });
    start();
});
