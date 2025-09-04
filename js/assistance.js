// ---  MOTIONS / MOVERS  ---------------------------------------------------

// --- WHITE ---
// Init
var moversW = localStorage.getItem('moversW')!==null?localStorage.getItem('moversW')==='true':false
$('#moversW').prop('checked', moversW)
var motionsW = localStorage.getItem('motionsW')!==null?localStorage.getItem('motionsW')==='true':false
$('#motionsW').prop('checked', motionsW)
$('#moversW').prop('disabled', !motionsW)

// Event
$('#motionsW').on('click', function () {
	motionsW = $('#motionsW').is(':checked')
	localStorage.setItem('motionsW', motionsW)
	motions = motionsW
	if (motionsW) {
		$('#moversW').prop('disabled', false)
	} else {
		$('#moversW').prop('disabled', true)
		$('#moversW').prop('checked', false)
		moversW = false
		localStorage.setItem('moversW', false)
		movers = false
		drawHighlights()
	}
})

$('#moversW').on('click', function () {
	moversW = $('#moversW').is(':checked')
	localStorage.setItem('moversW', moversW)
	movers = moversW
	drawHighlights()
})

// --- BLACK ---
// Init
var moversB = localStorage.getItem('moversB')!==null?localStorage.getItem('moversB')==='true':false
$('#moversB').prop('checked', moversB)
var motionsB = localStorage.getItem('motionsB')!==null?localStorage.getItem('motionsB')==='true':false
$('#motionsB').prop('checked', motionsB)
$('#moversB').prop('disabled', !motionsB)

// Event
$('#motionsB').on('click', function () {
	motionsB = $('#motionsB').is(':checked')
	localStorage.setItem('motionsB', motionsB)
	motions = motionsB
	if (motionsB) {
		$('#moversB').prop('disabled', false)
	} else {
		$('#moversB').prop('disabled', true)
		$('#moversB').prop('checked', false)
		moversB = false
		localStorage.setItem('moversB', false)
		movers = false
		drawHighlights()
	}
})

$('#moversB').on('click', function () {
	moversB = $('#moversB').is(':checked')
	localStorage.setItem('moversB', moversB)
	movers = moversB
	drawHighlights()
})


// ---  OPPONENT MOTIONS / MOVERS  ------------------------------------------

// --- WHITE ---
// Init
var opponentMoversW = localStorage.getItem('opponentMoversW')!==null?localStorage.getItem('opponentMoversW')==='true':false
$('#opponentMoversW').prop('checked', opponentMoversW)
var opponentMotionsW = localStorage.getItem('opponentMotionsW')!==null?localStorage.getItem('opponentMotionsW')==='true':false
$('#opponentMotionsW').prop('checked', opponentMotionsW)
$('#opponentMoversW').prop('disabled', !opponentMotionsW)

// Event
$('#opponentMotionsW').on('click', function () {
	opponentMotionsW = $('#opponentMotionsW').is(':checked')
	localStorage.setItem('opponentMotionsW', opponentMotionsW)
	opponentMotions = opponentMotionsW
	if (opponentMotionsW) {
		$('#opponentMoversW').prop('disabled', false)
	} else {
		$('#opponentMoversW').prop('disabled', true)
		$('#opponentMoversW').prop('checked', false)
		opponentMoversW = false
		localStorage.setItem('opponentMoversW', false)
		opponentMovers = false
		drawHighlights()
	}
})

$('#opponentMoversW').on('click', function () {
	opponentMoversW = $('#opponentMoversW').is(':checked')
	localStorage.setItem('opponentMoversW', opponentMoversW)
	opponentMovers = opponentMoversW
	drawHighlights()
})

// --- BLACK ---
// Init
var opponentMoversB = localStorage.getItem('opponentMoversB')!==null?localStorage.getItem('opponentMoversB')==='true':false
$('#opponentMoversB').prop('checked', opponentMoversB)
var opponentMotionsB = localStorage.getItem('opponentMotionsB')!==null?localStorage.getItem('opponentMotionsB')==='true':false
$('#opponentMotionsB').prop('checked', opponentMotionsB)
$('#opponentMoversB').prop('disabled', !opponentMotionsB)

// Event
$('#opponentMotionsB').on('click', function () {
	opponentMotionsB = $('#opponentMotionsB').is(':checked')
	localStorage.setItem('opponentMotionsB', opponentMotionsB)
	opponentMotions = opponentMotionsB
	if (opponentMotionsB) {
		$('#opponentMoversB').prop('disabled', false)
	} else {
		$('#opponentMoversB').prop('disabled', true)
		$('#opponentMoversB').prop('checked', false)
		opponentMoversB = false
		localStorage.setItem('opponentMoversB', false)
		opponentMovers = false
		drawHighlights()
	}
})

$('#opponentMoversB').on('click', function () {
	opponentMoversB = $('#opponentMoversB').is(':checked')
	localStorage.setItem('opponentMoversB', opponentMoversB)
	opponentMovers = opponentMoversB
	drawHighlights()
})


// ---  THREATS / ASSAILLANTS  ----------------------------------------------

// --- WHITE ---
// Init
var threatsW = localStorage.getItem('threatsW')!==null?localStorage.getItem('threatsW')==='true':false
$('#threatsW').prop('checked', threatsW)
var assailantsW = localStorage.getItem('assailantsW')!==null?localStorage.getItem('assailantsW')==='true':false
$('#assailantsW').prop('checked', assailantsW)
$('#assailantsW').prop('disabled', !threatsW)

// Event
$('#threatsW').on('click', function () {
	threatsW = $('#threatsW').is(':checked')
	localStorage.setItem('threatsW', threatsW)
	threats = threatsW
	drawHighlights()
	if (threatsW) {
		$('#assailantsW').prop('disabled', false)
	} else {
		$('#assailantsW').prop('disabled', true)
		$('#assailantsW').prop('checked', false)
		assailantsW = false
		localStorage.setItem('assailantsW', false)
		assailants = false
	}
})

$('#assailantsW').on('click', function () {
	assailantsW = $('#assailantsW').is(':checked')
	localStorage.setItem('assailantsW', assailantsW)
	assailants = assailantsW
})

// --- BLACK ---
// Init
var threatsB = localStorage.getItem('threatsB')!==null?localStorage.getItem('threatsB')==='true':false
$('#threatsB').prop('checked', threatsB)
var assailantsB = localStorage.getItem('assailantsB')!==null?localStorage.getItem('assailantsB')==='true':false
$('#assailantsB').prop('checked', assailantsB)
$('#assailantsB').prop('disabled', !threatsB)

// Event
$('#threatsB').on('click', function () {
	threatsB = $('#threatsB').is(':checked')
	localStorage.setItem('threatsB', threatsB)
	threats = threatsB
	drawHighlights()
	if (threatsB) {
		$('#assailantsB').prop('disabled', false)
	} else {
		$('#assailantsB').prop('disabled', true)
		$('#assailantsB').prop('checked', false)
		assailantsB = false
		localStorage.setItem('assailantsB', false)
		assailants = false
	}
})

$('#assailantsB').on('click', function () {
	assailantsB = $('#assailantsB').is(':checked')
	localStorage.setItem('assailantsB', assailantsB)
	assailants = assailantsB
})


// ---  ATTACKS / FIGHTERS  -------------------------------------------------

// --- WHITE ---
// Init
var attacksW = localStorage.getItem('attacksW')!==null?localStorage.getItem('attacksW')==='true':false
$('#attacksW').prop('checked', attacksW)
var fightersW = localStorage.getItem('fightersW')!==null?localStorage.getItem('fightersW')==='true':false
$('#fightersW').prop('checked', fightersW)
$('#fightersW').prop('disabled', !attacksW)

// Event
$('#attacksW').on('click', function () {
	attacksW = $('#attacksW').is(':checked')
	localStorage.setItem('attacksW', attacksW)
	attacks = attacksW
	drawHighlights()
	if (attacksW) {
		$('#fightersW').prop('disabled', false)
	} else {
		$('#fightersW').prop('disabled', true)
		$('#fightersW').prop('checked', false)
		fightersW = false
		localStorage.setItem('fightersW', false)
		fighters = false
	}
})

$('#fightersW').on('click', function () {
	fightersW = $('#fightersW').is(':checked')
	localStorage.setItem('fightersW', fightersW)
	fighters = fightersW
})

// --- BLACK ---
// Init
var attacksB = localStorage.getItem('attacksB')!==null?localStorage.getItem('attacksB')==='true':false
$('#attacksB').prop('checked', attacksB)
var fightersB = localStorage.getItem('fightersB')!==null?localStorage.getItem('fightersB')==='true':false
$('#fightersB').prop('checked', fightersB)
$('#fightersB').prop('disabled', !attacksB)

// Event
$('#attacksB').on('click', function () {
	attacksB = $('#attacksB').is(':checked')
	localStorage.setItem('attacksB', attacksB)
	attacks = attacksB
	drawHighlights()
	if (attacksB) {
		$('#fightersB').prop('disabled', false)
	} else {
		$('#fightersB').prop('disabled', true)
		$('#fightersB').prop('checked', false)
		fightersB = false
		localStorage.setItem('fightersB', false)
		fighters = false
	}
})

$('#fightersB').on('click', function () {
	fightersB = $('#fightersB').is(':checked')
	localStorage.setItem('fightersB', fightersB)
	fighters = fightersB
})


// ---  GUARDS / PROTECTORS  ------------------------------------------------

// --- WHITE ---
// Init
var guardsW = localStorage.getItem('guardsW')!==null?localStorage.getItem('guardsW')==='true':false
$('#guardsW').prop('checked', guardsW)
var protectorsW = localStorage.getItem('protectorsW')!==null?localStorage.getItem('protectorsW')==='true':false
$('#protectorsW').prop('checked', protectorsW)
$('#protectorsW').prop('disabled', !guardsW)

// Event
$('#guardsW').on('click', function () {
	guardsW = $('#guardsW').is(':checked')
	localStorage.setItem('guardsW', guardsW)
	guards = guardsW
	drawHighlights()
	if (guardsW) {
		$('#protectorsW').prop('disabled', false)
	} else {
		$('#protectorsW').prop('disabled', true)
		$('#protectorsW').prop('checked', false)
		protectorsW = false
		localStorage.setItem('protectorsW', protectorsW)
		protectors = false
	}
})

$('#protectorsW').on('click', function () {
	protectorsW = $('#protectorsW').is(':checked')
	localStorage.setItem('protectorsW', protectorsW)
	protectors = protectorsW
})

// --- BLACK ---
// Init
var guardsB = localStorage.getItem('guardsB')!==null?localStorage.getItem('guardsB')==='true':false
$('#guardsB').prop('checked', guardsB)
var protectorsB = localStorage.getItem('protectorsB')!==null?localStorage.getItem('protectorsB')==='true':false
$('#protectorsB').prop('checked', protectorsB)
$('#protectorsB').prop('disabled', !guardsB)

// Event
$('#guardsB').on('click', function () {
	guardsB = $('#guardsB').is(':checked')
	localStorage.setItem('guardsB', guardsB)
	guards = guardsB
	drawHighlights()
	if (guardsB) {
		$('#protectorsB').prop('disabled', false)
	} else {
		$('#protectorsB').prop('disabled', true)
		$('#protectorsB').prop('checked', false)
		protectorsB = false
		localStorage.setItem('protectorsB', protectorsB)
		protectors = false
	}
})

$('#protectorsB').on('click', function () {
	protectorsB = $('#protectorsB').is(':checked')
	localStorage.setItem('protectorsB', protectorsB)
	protectors = protectorsB
})


// ---  OPPONENT GUARDS / PROTECTORS  ---------------------------------------

// --- WHITE ---
// Init
var opponentGuardsW = localStorage.getItem('opponentGuardsW')!==null?localStorage.getItem('opponentGuardsW')==='true':false
$('#opponentGuardsW').prop('checked', opponentGuardsW)
var opponentProtectorsW = localStorage.getItem('opponentProtectorsW')!==null?localStorage.getItem('opponentProtectorsW')==='true':false
$('#opponentProtectorsW').prop('checked', opponentProtectorsW)
$('#opponentProtectorsW').prop('disabled', !opponentGuardsW)

// Event
$('#opponentGuardsW').on('click', function () {
	opponentGuardsW = $('#opponentGuardsW').is(':checked')
	localStorage.setItem('opponentGuardsW', opponentGuardsW)
	opponentGuards = opponentGuardsW
	drawHighlights()
	if (opponentGuardsW) {
		$('#opponentProtectorsW').prop('disabled', false)
	} else {
		$('#opponentProtectorsW').prop('disabled', true)
		$('#opponentProtectorsW').prop('checked', false)
		opponentProtectorsW = false
		localStorage.setItem('opponentProtectorsW', opponentProtectorsW)
		opponentProtectors = false
	}
})

$('#opponentProtectorsW').on('click', function () {
	opponentProtectorsW = $('#opponentProtectorsW').is(':checked')
	localStorage.setItem('opponentProtectorsW', opponentProtectorsW)
	opponentProtectors = opponentProtectorsW
})

// --- BLACK ---
// Init
var opponentGuardsB = localStorage.getItem('opponentGuardsB')!==null?localStorage.getItem('opponentGuardsB')==='true':false
$('#opponentGuardsB').prop('checked', opponentGuardsB)
var opponentProtectorsB = localStorage.getItem('opponentProtectorsB')!==null?localStorage.getItem('opponentProtectorsB')==='true':false
$('#opponentProtectorsB').prop('checked', opponentProtectorsB)
$('#opponentProtectorsB').prop('disabled', !opponentGuardsB)

// Event
$('#opponentGuardsB').on('click', function () {
	opponentGuardsB = $('#opponentGuardsB').is(':checked')
	localStorage.setItem('opponentGuardsB', opponentGuardsB)
	opponentGuards = opponentGuardsB
	drawHighlights()
	if (opponentGuardsB) {
		$('#opponentProtectorsB').prop('disabled', false)
	} else {
		$('#opponentProtectorsB').prop('disabled', true)
		$('#opponentProtectorsB').prop('checked', false)
		opponentProtectorsB = false
		localStorage.setItem('opponentProtectorsB', opponentProtectorsB)
		opponentProtectors = false
	}
})

$('#opponentProtectorsB').on('click', function () {
	opponentProtectorsB = $('#opponentProtectorsB').is(':checked')
	localStorage.setItem('opponentProtectorsB', opponentProtectorsB)
	opponentProtectors = opponentProtectorsB
})


// ---  AIMERS / OPPONENT AIMERS  -------------------------------------------

// --- WHITE ---
// Init
var aimersW = localStorage.getItem('aimersW')!==null?localStorage.getItem('aimersW')==='true':false
$('#aimersW').prop('checked', aimersW)
var opponentAimersW = localStorage.getItem('opponentAimersW')!==null?localStorage.getItem('opponentAimersW')==='true':false
$('#opponentAimersW').prop('checked', opponentAimersW)

// Event
$('#aimersW').on('click', function () {
	aimersW = $('#aimersW').is(':checked')
	localStorage.setItem('aimersW', aimersW)
	aimers = aimersW
	drawHighlights()
})

$('#opponentAimersW').on('click', function () {
	opponentAimersW = $('#opponentAimersW').is(':checked')
	opponentAimers = opponentAimersW
	localStorage.setItem('opponentAimersW', opponentAimersW)
	drawHighlights()
})

// --- BLACK ---
// Init
var aimersB = localStorage.getItem('aimersB')!==null?localStorage.getItem('aimersB')==='true':false
$('#aimersB').prop('checked', aimersB)
var opponentAimersB = localStorage.getItem('opponentAimersB')!==null?localStorage.getItem('opponentAimersB')==='true':false
$('#opponentAimersB').prop('checked', opponentAimersB)

// Event
$('#aimersB').on('click', function () {
	aimersB = $('#aimersB').is(':checked')
	localStorage.setItem('aimersB', aimersB)
	aimers = aimersB
	drawHighlights()
})

$('#opponentAimersB').on('click', function () {
	opponentAimersB = $('#opponentAimersB').is(':checked')
	localStorage.setItem('opponentAimersB', opponentAimersB)
	opponentAimers = opponentAimersB
	drawHighlights()
})


// ---  INITIAL START VALUES  -----------------------------------------------

var movers = moversW
var motions = motionsW
var opponentMovers = opponentMoversW
var opponentMotions = opponentMotionsW
var attacks = attacksW
var fighters = fightersW
var threats = threatsW
var assailants = assailantsW
var guards = guardsW
var protectors = protectorsW
var opponentGuards = opponentGuardsW
var opponentProtectors = opponentProtectorsW
var aimers = aimersW
var opponentAimers = opponentAimersW

// Event
$('#clearAllAssistanceBtn').on('click', function () {

	moversW = false
	$('#moversW').prop('checked', false)
	motionsW = false
	$('#motionsW').prop('checked', false)
	moversB = false
	$('#moversB').prop('checked', false)
	motionsB = false
	$('#motionsB').prop('checked', false)
	opponentMoversW = false
	$('#opponentMoversW').prop('checked', false)
	opponentMotionsW = false
	$('#opponentMotionsW').prop('checked', false)
	opponentMoversB = false
	$('#opponentMoversB').prop('checked', false)
	opponentMotionsB = false
	$('#opponentMotionsB').prop('checked', false)
	threatsW = false
	$('#threatsW').prop('checked', false)
	assailantsW = false
	$('#assailantsW').prop('checked', false)
	threatsB = false
	$('#threatsB').prop('checked', false)
	assailantsB = false
	$('#assailantsB').prop('checked', false)
	attacksW = false
	$('#attacksW').prop('checked', false)
	fightersW = false
	$('#fightersW').prop('checked', false)
	attacksB = false
	$('#attacksB').prop('checked', false)
	fightersB = false
	$('#fightersB').prop('checked', false)
	guardsW = false
	$('#guardsW').prop('checked', false)
	protectorsW = false
	$('#protectorsW').prop('checked', false)
	guardsB = false
	$('#guardsB').prop('checked', false)
	protectorsB = false
	$('#protectorsB').prop('checked', false)
	opponentGuardsW = false
	$('#opponentGuardsW').prop('checked', false)
	opponentProtectorsW = false
	$('#opponentProtectorsW').prop('checked', false)
	opponentGuardsB = false
	$('#opponentGuardsB').prop('checked', false)
	opponentProtectorsB = false
	$('#opponentProtectorsB').prop('checked', false)
	aimersW = false
	$('#aimersW').prop('checked', false)
	opponentAimersW = false
	$('#opponentAimersW').prop('checked', false)
	aimersB = false
	$('#aimersB').prop('checked', false)
	opponentAimersB = false
	$('#opponentAimersB').prop('checked', false)
	
	$('#moversW').prop('disabled', true)
	$('#moversB').prop('disabled', true)
	$('#opponentMoversW').prop('disabled', true)
	$('#opponentMoversB').prop('disabled', true)
	$('#assailantsW').prop('disabled', true)
	$('#assailantsB').prop('disabled', true)
	$('#fightersW').prop('disabled', true)
	$('#fightersB').prop('disabled', true)
	$('#protectorsW').prop('disabled', true)
	$('#protectorsB').prop('disabled', true)
	$('#opponentProtectorsW').prop('disabled', true)
	$('#opponentProtectorsB').prop('disabled', true)

	movers = false
	motions = false
	opponentMovers = false
	opponentMotions = false
	attacks = false
	fighters = false
	threats = false
	assailants = false
	guards = false
	protectors = false
	opponentGuards = false
	opponentProtectors = false
	aimers = false
	opponentAimers = false
	
	localStorage.clear()

	drawHighlights()
})

$('#clearAssistanceWBtn').on('click', function () {

	moversW = false
	$('#moversW').prop('checked', false)
	motionsW = false
	$('#motionsW').prop('checked', false)
	opponentMoversW = false
	$('#opponentMoversW').prop('checked', false)
	opponentMotionsW = false
	$('#opponentMotionsW').prop('checked', false)
	threatsW = false
	$('#threatsW').prop('checked', false)
	assailantsW = false
	$('#assailantsW').prop('checked', false)
	attacksW = false
	$('#attacksW').prop('checked', false)
	fightersW = false
	$('#fightersW').prop('checked', false)
	guardsW = false
	$('#guardsW').prop('checked', false)
	protectorsW = false
	$('#protectorsW').prop('checked', false)
	opponentGuardsW = false
	$('#opponentGuardsW').prop('checked', false)
	opponentProtectorsW = false
	$('#opponentProtectorsW').prop('checked', false)
	aimersW = false
	$('#aimersW').prop('checked', false)
	opponentAimersW = false
	$('#opponentAimersW').prop('checked', false)

	$('#moversW').prop('disabled', true)
	$('#opponentMoversW').prop('disabled', true)
	$('#assailantsW').prop('disabled', true)
	$('#fightersW').prop('disabled', true)
	$('#protectorsW').prop('disabled', true)
	$('#opponentProtectorsW').prop('disabled', true)

	movers = false
	motions = false
	opponentMovers = false
	opponentMotions = false
	attacks = false
	fighters = false
	threats = false
	assailants = false
	guards = false
	protectors = false
	opponentGuards = false
	opponentProtectors = false
	aimers = false
	opponentAimers = false

	localStorage.removeItem('motionsW')
	localStorage.removeItem('moversW')
	localStorage.removeItem('opponentMotionsW')
	localStorage.removeItem('opponentMoversW')
	localStorage.removeItem('threatsW')
	localStorage.removeItem('assailantsW')
	localStorage.removeItem('attacksW')
	localStorage.removeItem('fightersW')
	localStorage.removeItem('guardsW')
	localStorage.removeItem('protectorsW')
	localStorage.removeItem('opponentGuardsW')
	localStorage.removeItem('opponentProtectorsW')
	localStorage.removeItem('aimersW')
	localStorage.removeItem('opponentAimersW')

	drawHighlights()
})

$('#clearAssistanceBBtn').on('click', function () {

	moversB = false
	$('#moversB').prop('checked', false)
	motionsB = false
	$('#motionsB').prop('checked', false)
	opponentMoversB = false
	$('#opponentMoversB').prop('checked', false)
	opponentMotionsB = false
	$('#opponentMotionsB').prop('checked', false)
	threatsB = false
	$('#threatsB').prop('checked', false)
	assailantsB = false
	$('#assailantsB').prop('checked', false)
	attacksB = false
	$('#attacksB').prop('checked', false)
	fightersB = false
	$('#fightersB').prop('checked', false)
	guardsB = false
	$('#guardsB').prop('checked', false)
	protectorsB = false
	$('#protectorsB').prop('checked', false)
	opponentGuardsB = false
	$('#opponentGuardsB').prop('checked', false)
	opponentProtectorsB = false
	$('#opponentProtectorsB').prop('checked', false)
	aimersB = false
	$('#aimersB').prop('checked', false)
	opponentAimersB = false
	$('#opponentAimersB').prop('checked', false)

	$('#moversB').prop('disabled', true)
	$('#opponentMoversB').prop('disabled', true)
	$('#assailantsB').prop('disabled', true)
	$('#fightersB').prop('disabled', true)
	$('#protectorsB').prop('disabled', true)
	$('#opponentProtectorsB').prop('disabled', true)

	movers = false
	motions = false
	opponentMovers = false
	opponentMotions = false
	attacks = false
	fighters = false
	threats = false
	assailants = false
	guards = false
	protectors = false
	opponentGuards = false
	opponentProtectors = false
	aimers = false
	opponentAimers = false

	localStorage.removeItem('motionsB')
	localStorage.removeItem('moversB')
	localStorage.removeItem('opponentMotionsB')
	localStorage.removeItem('opponentMoversB')
	localStorage.removeItem('threatsB')
	localStorage.removeItem('assailantsB')
	localStorage.removeItem('attacksB')
	localStorage.removeItem('fightersB')
	localStorage.removeItem('guardsB')
	localStorage.removeItem('protectorsB')
	localStorage.removeItem('opponentGuardsB')
	localStorage.removeItem('opponentProtectorsB')
	localStorage.removeItem('aimersB')
	localStorage.removeItem('opponentAimersB')

	drawHighlights()
})

$('#fullAssistanceWBtn').on('click', function () {

	moversW = true
	$('#moversW').prop('checked', true)
	motionsW = true
	$('#motionsW').prop('checked', true)
	opponentMoversW = true
	$('#opponentMoversW').prop('checked', true)
	opponentMotionsW = true
	$('#opponentMotionsW').prop('checked', true)
	threatsW = true
	$('#threatsW').prop('checked', true)
	assailantsW = true
	$('#assailantsW').prop('checked', true)
	attacksW = true
	$('#attacksW').prop('checked', true)
	fightersW = true
	$('#fightersW').prop('checked', true)
	guardsW = true
	$('#guardsW').prop('checked', true)
	protectorsW = true
	$('#protectorsW').prop('checked', true)
	opponentGuardsW = true
	$('#opponentGuardsW').prop('checked', true)
	opponentProtectorsW = true
	$('#opponentProtectorsW').prop('checked', true)
	aimersW = true
	$('#aimersW').prop('checked', true)
	opponentAimersW = true
	$('#opponentAimersW').prop('checked', true)

	$('#moversW').prop('disabled', false)
	$('#opponentMoversW').prop('disabled', false)
	$('#assailantsW').prop('disabled', false)
	$('#fightersW').prop('disabled', false)
	$('#protectorsW').prop('disabled', false)
	$('#opponentProtectorsW').prop('disabled', false)

	movers = true
	motions = true
	opponentMovers = true
	opponentMotions = true
	attacks = true
	fighters = true
	threats = true
	assailants = true
	guards = true
	protectors = true
	opponentGuards = true
	opponentProtectors = true
	aimers = true
	opponentAimers = true

	localStorage.setItem('motionsW', true)
	localStorage.setItem('moversW', true)
	localStorage.setItem('opponentMotionsW', true)
	localStorage.setItem('opponentMoversW', true)
	localStorage.setItem('threatsW', true)
	localStorage.setItem('assailantsW', true)
	localStorage.setItem('attacksW', true)
	localStorage.setItem('fightersW', true)
	localStorage.setItem('guardsW', true)
	localStorage.setItem('protectorsW', true)
	localStorage.setItem('opponentGuardsW', true)
	localStorage.setItem('opponentProtectorsW', true)
	localStorage.setItem('aimersW', true)
	localStorage.setItem('opponentAimersW', true)

	drawHighlights()
})

$('#fullAssistanceBBtn').on('click', function () {

	moversB = true
	$('#moversB').prop('checked', true)
	motionsB = true
	$('#motionsB').prop('checked', true)
	opponentMoversB = true
	$('#opponentMoversB').prop('checked', true)
	opponentMotionsB = true
	$('#opponentMotionsB').prop('checked', true)
	threatsB = true
	$('#threatsB').prop('checked', true)
	assailantsB = true
	$('#assailantsB').prop('checked', true)
	attacksB = true
	$('#attacksB').prop('checked', true)
	fightersB = true
	$('#fightersB').prop('checked', true)
	guardsB = true
	$('#guardsB').prop('checked', true)
	protectorsB = true
	$('#protectorsB').prop('checked', true)
	opponentGuardsB = true
	$('#opponentGuardsB').prop('checked', true)
	opponentProtectorsB = true
	$('#opponentProtectorsB').prop('checked', true)
	aimersB = true
	$('#aimersB').prop('checked', true)
	opponentAimersB = true
	$('#opponentAimersB').prop('checked', true)

	$('#moversB').prop('disabled', false)
	$('#opponentMoversB').prop('disabled', false)
	$('#assailantsB').prop('disabled', false)
	$('#fightersB').prop('disabled', false)
	$('#protectorsB').prop('disabled', false)
	$('#opponentProtectorsB').prop('disabled', false)

	movers = true
	motions = true
	opponentMovers = true
	opponentMotions = true
	attacks = true
	fighters = true
	threats = true
	assailants = true
	guards = true
	protectors = true
	opponentGuards = true
	opponentProtectors = true
	aimers = true
	opponentAimers = true

	localStorage.setItem('motionsB', true)
	localStorage.setItem('moversB', true)
	localStorage.setItem('opponentMotionsB', true)
	localStorage.setItem('opponentMoversB', true)
	localStorage.setItem('threatsB', true)
	localStorage.setItem('assailantsB', true)
	localStorage.setItem('attacksB', true)
	localStorage.setItem('fightersB', true)
	localStorage.setItem('guardsB', true)
	localStorage.setItem('protectorsB', true)
	localStorage.setItem('opponentGuardsB', true)
	localStorage.setItem('opponentProtectorsB', true)
	localStorage.setItem('aimersB', true)
	localStorage.setItem('opponentAimersB', true)

	drawHighlights()
})

$('#defensiveStudyWBtn').on('click', function () {

	moversW = false
	$('#moversW').prop('checked', false)
	motionsW = false
	$('#motionsW').prop('checked', false)
	opponentMoversW = false
	$('#opponentMoversW').prop('checked', false)
	opponentMotionsW = true
	$('#opponentMotionsW').prop('checked', true)
	threatsW = true
	$('#threatsW').prop('checked', true)
	assailantsW = true
	$('#assailantsW').prop('checked', true)
	attacksW = false
	$('#attacksW').prop('checked', false)
	fightersW = false
	$('#fightersW').prop('checked', false)
	guardsW = true
	$('#guardsW').prop('checked', true)
	protectorsW = true
	$('#protectorsW').prop('checked', true)
	opponentGuardsW = false
	$('#opponentGuardsW').prop('checked', false)
	opponentProtectorsW = false
	$('#opponentProtectorsW').prop('checked', false)
	aimersW = false
	$('#aimersW').prop('checked', false)
	opponentAimersW = false
	$('#opponentAimersW').prop('checked', false)

	$('#moversW').prop('disabled', true)
	$('#opponentMoversW').prop('disabled', false)
	$('#assailantsW').prop('disabled', false)
	$('#fightersW').prop('disabled', true)
	$('#protectorsW').prop('disabled', false)
	$('#opponentProtectorsW').prop('disabled', true)

	movers = false
	motions = false
	opponentMovers = false
	opponentMotions = true
	attacks = false
	fighters = false
	threats = true
	assailants = true
	guards = true
	protectors = true
	opponentGuards = false
	opponentProtectors = false
	aimers = false
	opponentAimers = false

	localStorage.removeItem('motionsW')
	localStorage.removeItem('moversW')
	localStorage.setItem('opponentMotionsW', true)
	localStorage.setItem('threatsW', true)
	localStorage.setItem('assailantsW', true)
	localStorage.setItem('guardsW', true)
	localStorage.setItem('protectorsW', true)
	localStorage.removeItem('opponentMoversW')
	localStorage.removeItem('attacksW')
	localStorage.removeItem('fightersW')
	localStorage.removeItem('opponentGuardsW')
	localStorage.removeItem('opponentProtectorsW')
	localStorage.removeItem('aimersW')
	localStorage.removeItem('opponentAimersW')

	drawHighlights()
})

$('#defensiveStudyBBtn').on('click', function () {

	moversB = false
	$('#moversB').prop('checked', false)
	motionsB = false
	$('#motionsB').prop('checked', false)
	opponentMoversB = false
	$('#opponentMoversB').prop('checked', false)
	opponentMotionsB = true
	$('#opponentMotionsB').prop('checked', true)
	threatsB = true
	$('#threatsB').prop('checked', true)
	assailantsB = true
	$('#assailantsB').prop('checked', true)
	attacksB = false
	$('#attacksB').prop('checked', false)
	fightersB = false
	$('#fightersB').prop('checked', false)
	guardsB = true
	$('#guardsB').prop('checked', true)
	protectorsB = true
	$('#protectorsB').prop('checked', true)
	opponentGuardsB = false
	$('#opponentGuardsB').prop('checked', false)
	opponentProtectorsB = false
	$('#opponentProtectorsB').prop('checked', false)
	aimersB = false
	$('#aimersB').prop('checked', false)
	opponentAimersB = false
	$('#opponentAimersB').prop('checked', false)

	$('#moversB').prop('disabled', true)
	$('#opponentMoversB').prop('disabled', false)
	$('#assailantsB').prop('disabled', false)
	$('#fightersB').prop('disabled', true)
	$('#protectorsB').prop('disabled', false)
	$('#opponentProtectorsB').prop('disabled', true)

	movers = false
	motions = false
	opponentMovers = false
	opponentMotions = true
	attacks = false
	fighters = false
	threats = true
	assailants = true
	guards = true
	protectors = true
	opponentGuards = false
	opponentProtectors = false
	aimers = false
	opponentAimers = false

	localStorage.removeItem('motionsB')
	localStorage.removeItem('moversB')
	localStorage.setItem('opponentMotionsB', true)
	localStorage.setItem('threatsB', true)
	localStorage.setItem('assailantsB', true)
	localStorage.setItem('guardsB', true)
	localStorage.setItem('protectorsB', true)
	localStorage.removeItem('opponentMoversB')
	localStorage.removeItem('attacksB')
	localStorage.removeItem('fightersB')
	localStorage.removeItem('opponentGuardsB')
	localStorage.removeItem('opponentProtectorsB')
	localStorage.removeItem('aimersB')
	localStorage.removeItem('opponentAimersB')

	drawHighlights()
})

$('#offensiveStudyWBtn').on('click', function () {

	moversW = false
	$('#moversW').prop('checked', false)
	motionsW = true
	$('#motionsW').prop('checked', true)
	opponentMoversW = false
	$('#opponentMoversW').prop('checked', false)
	opponentMotionsW = false
	$('#opponentMotionsW').prop('checked', false)
	threatsW = false
	$('#threatsW').prop('checked', false)
	assailantsW = false
	$('#assailantsW').prop('checked', false)
	attacksW = true
	$('#attacksW').prop('checked', true)
	fightersW = true
	$('#fightersW').prop('checked', true)
	guardsW = false
	$('#guardsW').prop('checked', false)
	protectorsW = false
	$('#protectorsW').prop('checked', false)
	opponentGuardsW = true
	$('#opponentGuardsW').prop('checked', true)
	opponentProtectorsW = true
	$('#opponentProtectorsW').prop('checked', true)
	aimersW = false
	$('#aimersW').prop('checked', false)
	opponentAimersW = false
	$('#opponentAimersW').prop('checked', false)

	$('#moversW').prop('disabled', false)
	$('#opponentMoversW').prop('disabled', true)
	$('#assailantsW').prop('disabled', true)
	$('#fightersW').prop('disabled', false)
	$('#protectorsW').prop('disabled', true)
	$('#opponentProtectorsW').prop('disabled', false)

	movers = false
	motions = true
	opponentMovers = false
	opponentMotions = false
	attacks = true
	fighters = true
	threats = false
	assailants = false
	guards = false
	protectors = false
	opponentGuards = true
	opponentProtectors = true
	aimers = false
	opponentAimers = false

	localStorage.setItem('motionsW', true)
	localStorage.removeItem('moversW')
	localStorage.removeItem('opponentMotionsW')
	localStorage.removeItem('opponentMoversW')
	localStorage.removeItem('threatsW')
	localStorage.removeItem('assailantsW')
	localStorage.setItem('attacksW', true)
	localStorage.setItem('fightersW', true)
	localStorage.removeItem('guardsW')
	localStorage.removeItem('protectorsW')
	localStorage.setItem('opponentGuardsW', true)
	localStorage.setItem('opponentProtectorsW', true)
	localStorage.removeItem('aimersW')
	localStorage.removeItem('opponentAimersW')

	drawHighlights()
})

$('#offensiveStudyBBtn').on('click', function () {

	moversB = false
	$('#moversB').prop('checked', false)
	motionsB = true
	$('#motionsB').prop('checked', true)
	opponentMoversB = false
	$('#opponentMoversB').prop('checked', false)
	opponentMotionsB = false
	$('#opponentMotionsB').prop('checked', false)
	threatsB = false
	$('#threatsB').prop('checked', false)
	assailantsB = false
	$('#assailantsB').prop('checked', false)
	attacksB = true
	$('#attacksB').prop('checked', true)
	fightersB = true
	$('#fightersB').prop('checked', true)
	guardsB = false
	$('#guardsB').prop('checked', false)
	protectorsB = false
	$('#protectorsB').prop('checked', false)
	opponentGuardsB = true
	$('#opponentGuardsB').prop('checked', true)
	opponentProtectorsB = true
	$('#opponentProtectorsB').prop('checked', true)
	aimersB = false
	$('#aimersB').prop('checked', false)
	opponentAimersB = false
	$('#opponentAimersB').prop('checked', false)

	$('#moversB').prop('disabled', false)
	$('#opponentMoversB').prop('disabled', true)
	$('#assailantsB').prop('disabled', true)
	$('#fightersB').prop('disabled', false)
	$('#protectorsB').prop('disabled', true)
	$('#opponentProtectorsB').prop('disabled', false)

	movers = false
	motions = true
	opponentMovers = false
	opponentMotions = false
	attacks = true
	fighters = true
	threats = false
	assailants = false
	guards = false
	protectors = false
	opponentGuards = true
	opponentProtectors = true
	aimers = false
	opponentAimers = false

	localStorage.setItem('motionsB', true)
	localStorage.removeItem('moversB')
	localStorage.removeItem('opponentMotionsB')
	localStorage.removeItem('opponentMoversB')
	localStorage.removeItem('threatsB')
	localStorage.removeItem('assailantsB')
	localStorage.setItem('attacksB', true)
	localStorage.setItem('fightersB', true)
	localStorage.removeItem('guardsB')
	localStorage.removeItem('protectorsB')
	localStorage.setItem('opponentGuardsB', true)
	localStorage.setItem('opponentProtectorsB', true)
	localStorage.removeItem('aimersB')
	localStorage.removeItem('opponentAimersB')

	drawHighlights()
})
