/* ========================================= */
/* GLUCOSE FACTORY CONTROLLER */
/* ========================================= */


/* ========================================= */
/* ELEMENTS */
/* ========================================= */

const body =
    document.body;


const runButton =
    document.getElementById(
        "runButton"
    );


const resetButton =
    document.getElementById(
        "resetButton"
    );


const fedButton =
    document.getElementById(
        "fedButton"
    );


const fastingButton =
    document.getElementById(
        "fastingButton"
    );


const switchKnob =
    document.getElementById(
        "switchKnob"
    );


const systemStatus =
    document.getElementById(
        "systemStatus"
    );


const productionCounter =
    document.getElementById(
        "productionCounter"
    );


const glucoseOutput =
    document.getElementById(
        "glucoseOutput"
    );


const energyFill =
    document.getElementById(
        "energyFill"
    );


const messageTitle =
    document.getElementById(
        "messageTitle"
    );


const messageText =
    document.getElementById(
        "messageText"
    );


const incomingMolecule =
    document.getElementById(
        "incomingMolecule"
    );


const inputCards =
    document.querySelectorAll(
        "[data-substrate]"
    );


const gates =
    document.querySelectorAll(
        "[data-gate]"
    );



/* ========================================= */
/* STATE */
/* ========================================= */

let metabolicState =
    "fasting";


let productionRunning =
    false;


let selectedSubstrate =
    "lactate";


/* ========================================= */
/* SUBSTRATE INFORMATION */
/* ========================================= */

const substrates = {

    lactate: {

        title:
            "Lactate selected.",

        text:
            "Lactate can be transported to the liver and converted back into pyruvate. It can then provide carbon for glucose synthesis."

    },


    alanine: {

        title:
            "Alanine selected.",

        text:
            "Alanine can be converted to pyruvate in the liver through transamination, allowing its carbon skeleton to contribute to gluconeogenesis."

    },


    glycerol: {

        title:
            "Glycerol selected.",

        text:
            "Glycerol from triglyceride breakdown can enter the pathway through triose-phosphate intermediates such as DHAP."

    }

};



/* ========================================= */
/* MESSAGE FUNCTION */
/* ========================================= */

function setMessage(
    title,
    text
) {

    messageTitle.textContent =
        title;

    messageText.textContent =
        text;

}



/* ========================================= */
/* SUBSTRATE SELECTION */
/* ========================================= */

inputCards.forEach(
    card => {

        card.addEventListener(
            "click",
            () => {

                const substrate =
                    card.dataset.substrate;


                selectedSubstrate =
                    substrate;


                inputCards.forEach(
                    item => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                card.classList.add(
                    "selected"
                );


                const data =
                    substrates[
                        substrate
                    ];


                setMessage(
                    data.title,
                    data.text
                );


                animateIncomingMolecule();

            }
        );

    }
);



/* ========================================= */
/* INCOMING MOLECULE */
/* ========================================= */

function animateIncomingMolecule() {

    incomingMolecule.classList.remove(
        "molecule-moving"
    );


    void incomingMolecule.offsetWidth;


    incomingMolecule.classList.add(
        "molecule-moving"
    );

}



/* ========================================= */
/* ENZYME GATES */
/* ========================================= */

gates.forEach(
    gate => {

        gate.addEventListener(
            "click",
            () => {

                const gateName =
                    gate.dataset.gate;


                const info =
                    document.getElementById(
                        `gateInfo-${gateName}`
                    );


                const isOpen =
                    info.classList.contains(
                        "open"
                    );


                /*
                 * Close all gates first.
                 */

                document
                    .querySelectorAll(
                        ".gate-info"
                    )
                    .forEach(
                        panel => {

                            panel.classList.remove(
                                "open"
                            );

                        }
                    );


                gates.forEach(
                    item => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                /*
                 * Open selected gate.
                 */

                if (!isOpen) {

                    info.classList.add(
                        "open"
                    );

                    gate.classList.add(
                        "active"
                    );


                    showGateMessage(
                        gateName
                    );

                }

            }
        );

    }
);



/* ========================================= */
/* GATE MESSAGES */
/* ========================================= */

const gateMessages = {

    "pyruvate-carboxylase": {

        title:
            "Gate 01 unlocked.",

        text:
            "Pyruvate carboxylase converts pyruvate to oxaloacetate. ATP and biotin are required."

    },


    pepck: {

        title:
            "Gate 02 unlocked.",

        text:
            "PEP carboxykinase converts oxaloacetate to PEP while using GTP and releasing CO₂."

    },


    fbpase: {

        title:
            "Gate 03 unlocked.",

        text:
            "Fructose-1,6-bisphosphatase removes phosphate from fructose-1,6-bisphosphate and bypasses PFK-1."

    },


    g6pase: {

        title:
            "Gate 04 unlocked.",

        text:
            "Glucose-6-phosphatase removes the final phosphate, producing free glucose that can be released by the liver."

    }

};



function showGateMessage(
    gateName
) {

    const data =
        gateMessages[
            gateName
        ];


    if (!data) return;


    setMessage(
        data.title,
        data.text
    );

}



/* ========================================= */
/* METABOLIC STATE */
/* ========================================= */

function setMetabolicState(
    state
) {

    metabolicState =
        state;


    if (
        state ===
        "fasting"
    ) {

        body.classList.remove(
            "fed-mode"
        );


        fastingButton.classList.add(
            "active-state"
        );


        fedButton.classList.remove(
            "active-state"
        );


        setMessage(
            "FASTING MODE ACTIVE.",
            "Low carbohydrate availability favors hepatic glucose production through gluconeogenesis."
        );

    }

    else {

        body.classList.add(
            "fed-mode"
        );


        fedButton.classList.add(
            "active-state"
        );


        fastingButton.classList.remove(
            "active-state"
        );


        setMessage(
            "FED MODE ACTIVE.",
            "When carbohydrate availability is high, gluconeogenesis is generally less active."
        );

    }

}



fastingButton.addEventListener(
    "click",
    () => {

        setMetabolicState(
            "fasting"
        );

    }
);


fedButton.addEventListener(
    "click",
    () => {

        setMetabolicState(
            "fed"
        );

    }
);



/* ========================================= */
/* PRODUCTION STEPS */
/* ========================================= */

const productionSteps = [

    {
        name:
            "INPUT",

        progress:
            5,

        message:
            "Carbon source entering the factory."

    },

    {
        name:
            "PYRUVATE",

        progress:
            12,

        message:
            "The carbon skeleton is ready for the first bypass."

    },

    {
        name:
            "GATE 01",

        progress:
            22,

        gate:
            "pyruvate-carboxylase",

        message:
            "Pyruvate is converted to oxaloacetate."

    },

    {
        name:
            "OXALOACETATE",

        progress:
            30,

        message:
            "Oxaloacetate is positioned for conversion to PEP."

    },

    {
        name:
            "GATE 02",

        progress:
            40,

        gate:
            "pepck",

        message:
            "Oxaloacetate is converted to PEP."

    },

    {
        name:
            "PEP",

        progress:
            47,

        message:
            "PEP enters the reversible portion of the pathway."

    },

    {
        name:
            "REVERSE GLYCOLYSIS",

        progress:
            62,

        message:
            "Reversible glycolytic reactions move the pathway toward a six-carbon intermediate."

    },

    {
        name:
            "GATE 03",

        progress:
            73,

        gate:
            "fbpase",

        message:
            "Fructose-1,6-bisphosphate is converted to fructose-6-phosphate."

    },

    {
        name:
            "G-6-P",

        progress:
            88,

        message:
            "Glucose-6-phosphate is the final phosphorylated intermediate."

    },

    {
        name:
            "GATE 04",

        progress:
            95,

        gate:
            "g6pase",

        message:
            "The final phosphate is removed."

    },

    {
        name:
            "GLUCOSE",

        progress:
            100,

        message:
            "Production complete. Glucose is ready for release into the blood."

    }

];



/* ========================================= */
/* UPDATE PROGRESS */
/* ========================================= */

function updateProgress(
    progress
) {

    productionCounter.textContent =
        `${String(progress).padStart(2, "0")}%`;

}



/* ========================================= */
/* HIGHLIGHT GATE DURING PRODUCTION */
/* ========================================= */

function highlightProductionGate(
    gateName
) {

    gates.forEach(
        gate => {

            gate.classList.remove(
                "active"
            );

        }
    );


    document
        .querySelectorAll(
            ".gate-info"
        )
        .forEach(
            panel => {

                panel.classList.remove(
                    "open"
                );

            }
        );


    if (!gateName) return;


    const gate =
        document.querySelector(
            `[data-gate="${gateName}"]`
        );


    const info =
        document.getElementById(
            `gateInfo-${gateName}`
        );


    if (gate) {

        gate.classList.add(
            "active"
        );

    }


    if (info) {

        info.classList.add(
            "open"
        );

    }

}



/* ========================================= */
/* PRODUCTION ANIMATION */
/* ========================================= */

async function runProduction() {

    if (productionRunning) return;


    productionRunning =
        true;


    runButton.disabled =
        true;


    runButton.textContent =
        "⏳ PRODUCTION RUNNING";


    body.classList.add(
        "production-running"
    );


    glucoseOutput.classList.remove(
        "produced"
    );


    systemStatus.textContent =
        "PROCESSING";


    setMessage(
        "Production initiated.",
        "The selected carbon source is entering the glucose production line."
    );


    /*
     * Reset progress.
     */

    updateProgress(
        0
    );


    /*
     * Run each stage.
     */

    for (
        let i = 0;
        i < productionSteps.length;
        i++
    ) {

        const step =
            productionSteps[i];


        updateProgress(
            step.progress
        );


        if (
            step.gate
        ) {

            highlightProductionGate(
                step.gate
            );

        }

        else {

            gates.forEach(
                gate => {

                    gate.classList.remove(
                        "active"
                    );

                }
            );

        }


        setMessage(
            `${step.name} — ACTIVE`,
            step.message
        );


        /*
         * Move the molecule
         * when appropriate.
         */

        if (
            i === 0 ||
            i === 2 ||
            i === 4 ||
            i === 7 ||
            i === 9
        ) {

            animateIncomingMolecule();

        }


        await wait(
            900
        );

    }


    /*
     * Final state.
     */

    glucoseOutput.classList.add(
        "produced"
    );


    systemStatus.textContent =
        "COMPLETE";


    setMessage(
        "PRODUCTION COMPLETE.",
        "One glucose molecule has been synthesized from non-carbohydrate carbon and is ready for release."
    );


    updateProgress(
        100
    );


    runButton.disabled =
        false;


    runButton.textContent =
        "▶ RUN AGAIN";


    body.classList.remove(
        "production-running"
    );


    productionRunning =
        false;

}



/* ========================================= */
/* WAIT HELPER */
/* ========================================= */

function wait(
    milliseconds
) {

    return new Promise(
        resolve => {

            setTimeout(
                resolve,
                milliseconds
            );

        }
    );

}



/* ========================================= */
/* RUN BUTTON */
/* ========================================= */

runButton.addEventListener(
    "click",
    runProduction
);



/* ========================================= */
/* RESET */
/* ========================================= */

resetButton.addEventListener(
    "click",
    () => {

        if (
            productionRunning
        ) {

            return;

        }


        /*
         * Reset progress.
         */

        updateProgress(
            0
        );


        /*
         * Reset output.
         */

        glucoseOutput.classList.remove(
            "produced"
        );


        /*
         * Reset gates.
         */

        gates.forEach(
            gate => {

                gate.classList.remove(
                    "active"
                );

            }
        );


        document
            .querySelectorAll(
                ".gate-info"
            )
            .forEach(
                panel => {

                    panel.classList.remove(
                        "open"
                    );

                }
            );


        /*
         * Reset inputs.
         */

        inputCards.forEach(
            card => {

                card.classList.remove(
                    "selected"
                );

            }
        );


        /*
         * Reset status.
         */

        systemStatus.textContent =
            "READY";


        runButton.disabled =
            false;


        runButton.textContent =
            "▶ RUN PRODUCTION";


        body.classList.remove(
            "production-running"
        );


        /*
         * Reset state.
         */

        setMetabolicState(
            "fasting"
        );


        /*
         * Reset message.
         */

        setMessage(
            "Factory ready.",
            "Select an input or open an enzyme gate to explore gluconeogenesis."
        );

    }
);



/* ========================================= */
/* INITIAL STATE */
/* ========================================= */

setMetabolicState(
    "fasting"
);

updateProgress(
    0
);