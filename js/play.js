// ===================================================================================
//                                  CHESS ASSISTANCE
// ===================================================================================

'use strict'

var showTrace = true
var showTraceData = false

var gameStarted = true
var autoPlay = false
var stopPlay = false

var game = (typeof Chess !== 'undefined' ? new Chess() : null)
var moveColor = 'white'
var allMoves = []
var allDefensives = []
var allOpponentMoves = []
var allOpponentDefensives = []

var config = {
	draggable: true,
	dropOffBoard: 'trash',
	position: 'start',
	pieceTheme: 'img/standardsvg/{piece}.svg',
	onMouseoverSquare: onMouseoverSquare,
	onMouseoutSquare: onMouseoutSquare,
	onDragStart: onDragStart,
	onDrop: onDrop,
	onSnapbackEnd: onSnapbackEnd,
	onSnapEnd: onSnapEnd,
	onMoveEnd: onMoveEnd
}

var board = (typeof ChessBoard !== 'undefined' ? new ChessBoard('boardDiv', config) : null)
var boardView = 'white'
var piecesView = 'standard'
var checkSquare = null
var lastMoveSquareFrom = null
var lastMoveSquareTo = null

var defaultFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'
var defaultEndFen = 'w KQkq - 0 1'
var emptyFen = '8/8/8/8/8/8/8/8'
var emptyEndFen = 'w - - 0 1'

var $board = $('#boardDiv')
var $warning = $('#warning')
var $status = $('#status')
var $pgn = $('#pgn')
var $showFen = $('#showFen')
var loadFen = null

var squareClass = 'square-55d63'
var whiteSquareClass = 'white-1e1d7'
var blackSquareClass = 'black-3c85d'

// deprecated
var colorToHighlight = null
var wSquareFrom = null
var wSquareTo = null
var bSquareFrom = null
var bSquareTo = null


// ---  SQUARE DISPLAY  --------------------------------------------------------------

function drawHighlights () {
	if (!board) return

	if (wSquareFrom !== null) {
//		highlightLastMove(wSquareFrom, wSquareTo, 'white')
	}
	if (bSquareFrom !== null) {
//		highlightLastMove(bSquareFrom, bSquareTo, 'black')
	}

	removeHighlightMovers('white')
	removeHighlightMovers('black')
	if (movers) {
		let movers = getMoversPositions()
		for (let i = 0; i < movers.length; i++) {
			highlightMover(moveColor, movers[i])
		}
	}
	if (opponentMovers) {
		let opponentColor = moveColor==='white'?'black':'white'
		let movers = getOpponentMoversPositions()
		for (let i = 0; i < movers.length; i++) {
			highlightMover(opponentColor, movers[i])
		}
	}

	removeHighlightAttacks()
	if (attacks) {
		let attacks = getAttacksPositions()
		for (let i = 0; i < attacks.length; i++) {
			highlightAttack(attacks[i])
		}
	}
	removeHighlightThreats()
	if (threats) {
		let threats = getThreatsPositions()
		for (let i = 0; i < threats.length; i++) {
			highlightThreat(threats[i])
		}
	}

	if (moveColor === 'white') {
		config.showWhiteAimers = aimers
		config.showBlackAimers = opponentAimers
	} else {
		config.showWhiteAimers = opponentAimers
		config.showBlackAimers = aimers
	}
	board.displayAimers(config.showWhiteAimers, config.showBlackAimers)

	if (checkSquare !== null) {
		highlightCheck()
	} else {
		removeHighlightCheck()
	}

}

function deleteHighlights () {
	removeHighlightMovers('white')
	removeHighlightMovers('black')
	removeHighlightAttacks()
	removeHighlightThreats()
	deleteAimers()
	removeHighlightCheck()
}

// deprecated
function removeHighlightLastMoves (color) {
	$board.find('.' + squareClass)
		.removeClass('highlight-' + color)
	if (color === 'white') {
		wSquareFrom = null
		wSquareTo = null
	} else {
		bSquareFrom = null
		bSquareTo = null
	}
}

// deprecated
function highlightLastMove (from, to, color) {
	if (color === 'white') {
		wSquareFrom = from
		wSquareTo = to
	} else {
		bSquareFrom = from
		bSquareTo = to
	}
	$board.find('.square-' + from)
		.addClass('highlight-' + color)
	$board.find('.square-' + to)
		.addClass('highlight-' + color)
}

function removeMotionsSquares () {
	$board.find('.' + squareClass)
		.removeClass('square-motion-ws')
		.removeClass('square-motion-bs')
}

function motionSquare (square) {
	let $square = $board.find('.square-' + square)
	if ($square.hasClass(whiteSquareClass)) {
		$square.addClass('square-motion-ws')
	} else {
		$square.addClass('square-motion-bs')
	}
}

function removeFightersSquares () {
	$board.find('.' + squareClass)
		.removeClass('square-fighter-ws')
		.removeClass('square-fighter-bs')
}

function fighterSquare (square) {
	let $square = $board.find('.square-' + square)
	if ($square.hasClass(whiteSquareClass)) {
		$square.addClass('square-fighter-ws')
	} else {
		$square.addClass('square-fighter-bs')
	}
}

function removeAssailantsSquares () {
	$board.find('.' + squareClass)
		.removeClass('square-assailant-ws')
		.removeClass('square-assailant-bs')
}

function assailantSquare (square) {
	let $square = $board.find('.square-' + square)
	if ($square.hasClass(whiteSquareClass)) {
		$square.addClass('square-assailant-ws')
	} else {
		$square.addClass('square-assailant-bs')
	}
}

function removeProtectorsSquares () {
	$board.find('.' + squareClass)
		.removeClass('square-protector-ws')
		.removeClass('square-protector-bs')
}

function protectorSquare (square) {
	let $square = $board.find('.square-' + square)
	if ($square.hasClass(whiteSquareClass)) {
		$square.addClass('square-protector-ws')
	} else {
		$square.addClass('square-protector-bs')
	}
}

function removeOpponentProtectorsSquares () {
	$board.find('.' + squareClass)
		.removeClass('square-opponent-protector-ws')
		.removeClass('square-opponent-protector-bs')
}

function opponentProtectorSquare (square) {
	let $square = $board.find('.square-' + square)
	if ($square.hasClass(whiteSquareClass)) {
		$square.addClass('square-opponent-protector-ws')
	} else {
		$square.addClass('square-opponent-protector-bs')
	}
}

function removeHighlightMovers (color) {
	$board.find('.' + squareClass)
		.removeClass('highlight-mover-' + color + '-ws')
		.removeClass('highlight-mover-' + color + '-bs')
}

function highlightMover (color, square) {
	let $square = $board.find('.square-' + square)
	if ($square.hasClass(whiteSquareClass)) {
		$square.addClass('highlight-mover-' + color + '-ws')
	} else {
		$square.addClass('highlight-mover-' + color + '-bs')
	}
}

function removeHighlightAttacks () {
	$board.find('.' + squareClass)
		.removeClass('highlight-attack-ws')
		.removeClass('highlight-attack-bs')
		.removeClass('highlight-attack-guard-ws')
		.removeClass('highlight-attack-guard-bs')
}

function highlightAttack (square) {
	let $square = $board.find('.square-' + square)
	if (opponentGuards && getOpponentProtectorsGuardPositions(square).length>0) {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-attack-guard-ws')
		} else {
			$square.addClass('highlight-attack-guard-bs')
		}
	} else {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-attack-ws')
		} else {
			$square.addClass('highlight-attack-bs')
		}
	}
}

function removeHighlightThreats () {
	$board.find('.' + squareClass)
		.removeClass('highlight-threat-ws')
		.removeClass('highlight-threat-bs')
		.removeClass('highlight-threat-guard-ws')
		.removeClass('highlight-threat-guard-bs')
	}

function highlightThreat (square) {
	let $square = $board.find('.square-' + square)
	if (guards && getProtectorsGuardPositions(square).length>0) {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-threat-guard-ws')
		} else {
			$square.addClass('highlight-threat-guard-bs')
		}
	} else {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-threat-ws')
		} else {
			$square.addClass('highlight-threat-bs')
		}
	}
}

function removeHighlightGuards () {
	$board.find('.' + squareClass)
		.removeClass('highlight-guard-ws')
		.removeClass('highlight-guard-bs')
		.removeClass('highlight-guard-threat-ws')
		.removeClass('highlight-guard-threat-bs')
}

function highlightGuard (square) {
	let $square = $board.find('.square-' + square)
	if (threats && getAssailantsThreatPositions(square).length>0) {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-guard-threat-ws')
		} else {
			$square.addClass('highlight-guard-threat-bs')
		}
	} else {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-guard-ws')
		} else {
			$square.addClass('highlight-guard-bs')
		}
	}
}

function removeHighlightOpponentGuards () {
	$board.find('.' + squareClass)
		.removeClass('highlight-opponent-guard-ws')
		.removeClass('highlight-opponent-guard-bs')
		.removeClass('highlight-guard-attack-ws')
		.removeClass('highlight-guard-attack-bs')
}

function highlightOpponentGuard (square) {
	let $square = $board.find('.square-' + square)
	if (attacks && getFightersAttackPositions(square).length>0) {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-guard-attack-ws')
		} else {
			$square.addClass('highlight-guard-attack-bs')
		}
	} else {
		if ($square.hasClass(whiteSquareClass)) {
			$square.addClass('highlight-opponent-guard-ws')
		} else {
			$square.addClass('highlight-opponent-guard-bs')
		}
	}
}

function removeHighlightCheck () {
	$board.find('.' + squareClass)
		.removeClass('highlight-check-ws')
		.removeClass('highlight-check-bs')
}

function highlightCheck () {
	let $checkSquare = $board.find('.square-' + checkSquare)
	if ($checkSquare.hasClass(whiteSquareClass)) {
		$checkSquare.addClass('highlight-check-ws')
	} else {
		$checkSquare.addClass('highlight-check-bs')
	}
}


// ---  MOUSE DISPLAY  ---------------------------------------------------------------

function onMouseoverSquare (square, piece) {
	if (!gameStarted) return

	if (motions) {
		let motions = getMotionsMoverPositions(square)
		if (motions.length !== 0) {
			// motionSquare(square)
			for (let i = 0; i < motions.length; i++) {
				motionSquare(motions[i])
			}
		}
	}

	if (opponentMotions) {
		let motions = getOpponentMotionsMoverPositions(square)
		if (motions.length !== 0) {
			// motionSquare(square)
			for (let i = 0; i < motions.length; i++) {
				motionSquare(motions[i])
			}
		}
	}

	if (fighters) {
		let fighters = getFightersAttackPositions(square)
		if (fighters.length !== 0) {
			for (let i = 0; i < fighters.length; i++) {
				fighterSquare(fighters[i])
			}
		}
	}

	if (assailants) {
		let assailants = getAssailantsThreatPositions(square)
		if (assailants.length !== 0) {
			for (let i = 0; i < assailants.length; i++) {
				assailantSquare(assailants[i])
			}
		}
	}

	if (guards) {
		let guards = getGuardsPositions()
		if (guards.includes(square)) {
			highlightGuard(square)
		}
	}

	if (opponentGuards) {
		let guards = getOpponentGuardsPositions()
		if (guards.includes(square)) {
			highlightOpponentGuard(square)
		}
	}

	if (protectors) {
		let protectors = getProtectorsGuardPositions(square)
		if (protectors.length !== 0) {
			for (let i = 0; i < protectors.length; i++) {
				protectorSquare(protectors[i])
			}
		}
	}

	if (opponentProtectors) {
		let protectors = getOpponentProtectorsGuardPositions(square)
		if (protectors.length !== 0) {
			for (let i = 0; i < protectors.length; i++) {
				opponentProtectorSquare(protectors[i])
			}
		}
	}
}

function onMouseoutSquare (square, piece) {
	if (!gameStarted) return

	removeMotionsSquares()
	removeFightersSquares()
	removeAssailantsSquares()
	removeHighlightGuards()
	removeHighlightOpponentGuards()
	removeProtectorsSquares()
	removeOpponentProtectorsSquares()
}


// ---  DRAG N DROP PLAY  ------------------------------------------------------------

function onDragStart (source, piece, position, orientation) {
	if (showTrace) {
		console.log('PLAY> onDragStart: '+piece+', '+source)
	}
	$warning.html('from: '+source)

	if (!gameStarted) return

	// game over?
	if (!game || game.game_over()) return false

	// only pick up pieces for the side to move
	if ((game.turn() === 'w' && piece.search(/^b/) !== -1) || (game.turn() === 'b' && piece.search(/^w/) !== -1)) {
		$warning.html('Wrong color')
		return false
	}
}

function onDrop (source, target, piece, newP, oldP, orientation) {
	if (showTrace) {
		console.log('PLAY> onDrop: '+piece+', '+source+', '+target)
	}
	$warning.html($warning.html()+' to: '+target)

	if (gameStarted) {
		if (target === source) return

		removeMotionsSquares()
		removeAssailantsSquares()
		removeHighlightGuards()
		removeProtectorsSquares()

		// see if the move is legal
		let move = game.move({
			from: source,
			to: target,
			promotion: 'q' // NOTE: always try to promote to queen for more simplicity
		})

		// illegal move
		if (move === null) return 'snapback'

		updateMoveColor()
		allMoves = game.moves({verbose: true})
		allDefensives = game.moves({defensive: true, verbose: true})
		allOpponentMoves = game.moves({opponent: true, verbose: true})
		allOpponentDefensives = game.moves({opponent: true, defensive: true, verbose: true})

		updateAimers()
	} else {
		if(target === 'offboard') updateStatus() // inutule car ne beneficie pas encore de la mise a jour de la position
	}
}

function onSnapbackEnd (piece, source, position, orientation) {
	if (showTrace) console.log('PLAY> onSnapbackEnd: '+piece+', '+source)

	if (!gameStarted) return

	$warning.html('Illegal move')
}

function onSnapEnd (source, target, piece) {
	if (showTrace) console.log('PLAY> onSnapEnd :'+piece+', '+source+', '+target)

	if (gameStarted) {
		if (target === source) {
			$warning.html('<br />')
			return
		}

		// display extra move after drop
		board.position(game.fen(), false)
		updateCheckSquare()

		setAssistanceParams()
		updateStatus()
		drawHighlights()
	} else {
		updateStatus()
	}
}


// ---  RANDOM PLAY  -----------------------------------------------------------------

function makeRandomMove () {
	if (!gameStarted) return
	if (stopPlay) {
		stopPlay = false
		return
	}

	// game over?
	if (game.game_over()) return

	let randomIdx = Math.floor(Math.random() * allMoves.length)
	let move = allMoves[randomIdx]

	$warning.html('from: '+move.from+' to: '+move.to)

	game.move(move.san)

	updateMoveColor()

	allMoves = game.moves({verbose: true})
	allDefensives = game.moves({defensive: true, verbose: true})
	allOpponentMoves = game.moves({opponent: true, verbose: true})
	allOpponentDefensives = game.moves({opponent: true, defensive: true, verbose: true})

	updateAimers()

	// display extra move after move
	board.position(game.fen())
	updateCheckSquare()
}


// ---  STOCKFISH PLAY  --------------------------------------------------------------

async function postChessApi(data = {}) {
	const response = await fetch("https://chess-api.com/v1", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify(data),
	})
	return response.json()
}

async function getStockfishOnline(data = "") {
	const response = await fetch("https://stockfish.online/api/s/v2.php" + data, {
		method: "GET",
	})
	return response.json()
}

function makeStockfishMove () {
	if (!gameStarted) return
	if (stopPlay) {
		stopPlay = false
		return
	}

	// game over?
	if (game.game_over()) return

	if (false) { // uncomment chess.js lign 1070
		postChessApi({ fen: game.fen(), maxThinkingTime: 100, depth: 18 }).then((data) => {
			if (showTrace) console.log('API response')
			if (showTrace) console.log(data)

			$warning.html('from: '+data.from+' to: '+data.to)

			game.move(data.san)

			updateMoveColor()

			allMoves = game.moves({verbose: true})
			allDefensives = game.moves({defensive: true, verbose: true})
			allOpponentMoves = game.moves({opponent: true, verbose: true})
			allOpponentDefensives = game.moves({opponent: true, defensive: true, verbose: true})

			updateAimers()

			// display extra move after move
			board.position(game.fen())
			updateCheckSquare()
		})
	}
	if (true) {
		getStockfishOnline("?fen="+encodeURI(game.fen())+"&depth=15").then((data) => {
			if (showTrace) console.log('API response')
			if (showTrace) console.log(data)
			const move = data.bestmove.split(" ")[1].trim();

			$warning.html('from: '+move.slice(0, 2)+' to: '+move.slice(2, 4))

			game.move(move, { sloppy: true })

			updateMoveColor()

			allMoves = game.moves({verbose: true})
			allDefensives = game.moves({defensive: true, verbose: true})
			allOpponentMoves = game.moves({opponent: true, verbose: true})
			allOpponentDefensives = game.moves({opponent: true, defensive: true, verbose: true})

			updateAimers()

			// display extra move after move
			board.position(game.fen())
			updateCheckSquare()
		})
	}
}

function onMoveEnd (newP, oldP) {
	if (!gameStarted) return

	if (showTrace) console.log('PLAY> onMoveEnd')

	setAssistanceParams()
	updateStatus()
	drawHighlights()

	// if (autoPlay) setTimeout(makeRandomMove, 500)
	if (autoPlay) setTimeout(makeStockfishMove, 500)
}


// ---  DISPLAY INFOS  ---------------------------------------------------------------

function updateMoveColor () {
	if (game.turn() === 'w') {
		moveColor = 'white'
	} else {
		moveColor = 'black'
	}
}

function updateCheckSquare () {
	if (game.in_check()) {
		checkSquare = getPiecePositions({type: 'k', color: game.turn()})[0]
	} else {
		checkSquare = null
	}

}

function updateStatus () {

	if (gameStarted) {
		let status = '<b>Status :</b> '

		// checkmate?
		if (game.in_checkmate()) {
			status += 'Game over: ' + moveColor + ' is in checkmate !'
		}
		// draw?
		else if (game.in_draw()) {
			status += 'Game over: drawn position'
		}
		// game still on
		else {
			status += moveColor + ' to move'
			// check?
			if (game.in_check()) {
				status += ': ' + moveColor + ' is in check !'
			}
		}

		// $warning.html('<br />')

		$status.html(status)
		$pgn.html('<b>PGN :</b> '+game.pgn())
		$('#loadFen').val('')
		$showFen.html(game.fen())
		if (showTraceData) {
			console.log('allMoves:')
			console.log(game.moves())
			console.log(allMoves)
			console.log('allDefensives:')
			console.log(game.moves({defensive: true}))
			console.log(allDefensives)
			console.log('allOpponentMoves:')
			console.log(game.moves({opponent: true}))
			console.log(allOpponentMoves)
			console.log('allOpponentDefensives:')
			console.log(game.moves({opponent: true, defensive: true}))
			console.log(allOpponentDefensives)
		}
	} else {
		// $warning.html('<br />')

		$status.html('')
		$pgn.html('')
		$('#loadFen').val('')
		$showFen.html(board.fen())
	}
}


// ---  CHESS.JS FUNCTIONS  ----------------------------------------------------------

function getPiecePositions (piece) {
	return [].concat(...game.board()).map((p, index) => {
		if (p !== null && p.type === piece.type && p.color === piece.color) {
			return index
		}
	}).filter(Number.isInteger).map((piece_index) => {
		const row = 'abcdefgh'[piece_index % 8]
		const column = Math.ceil((64 - piece_index) / 8)
		return row + column
	})
}

function getMoversPositions () {
	return allMoves.map((m, index) => {
		if (m !== null) {
			return m.from
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getOpponentMoversPositions () {
	return allOpponentMoves.map((m, index) => {
		if (m !== null) {
			return m.from
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getMotionsMoverPositions (square) {
	return allMoves.map((m, index) => {
		if (m !== null && m.from === square) {
			return m.to
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getOpponentMotionsMoverPositions (square) {
	return allOpponentMoves.map((m, index) => {
		if (m !== null && m.from === square) {
			return m.to
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getAttacksPositions () {
	return allMoves.map((m, index) => {
		if (m !== null && ((m.flags === 'c')||(m.flags === 'e')||(m.flags === 'cp'))) {
			return m.to
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getFightersAttackPositions (square) {
	return allMoves.map((m, index) => {
		if (m !== null && m.to === square && ((m.flags === 'c')||(m.flags === 'e')||(m.flags === 'cp'))) {
			return m.from
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getThreatsPositions () {
	return allOpponentMoves.map((m, index) => {
		if (m !== null && ((m.flags === 'c')||(m.flags === 'e')||(m.flags === 'cp'))) {
			return m.to
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getAssailantsThreatPositions (square) {
	return allOpponentMoves.map((m, index) => {
		if (m !== null && m.to === square && ((m.flags === 'c')||(m.flags === 'e')||(m.flags === 'cp'))) {
			return m.from
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getGuardsPositions () {
	return allDefensives.map((m, index) => {
		if (m !== null && m.flags === 'd') {
			return m.to
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getProtectorsGuardPositions (square) {
	return allDefensives.map((m, index) => {
		if (m !== null && m.to === square && m.flags === 'd') {
			return m.from
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})

}

function getOpponentGuardsPositions () {
	return allOpponentDefensives.map((m, index) => {
		if (m !== null && m.flags === 'd') {
			return m.to
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function getOpponentProtectorsGuardPositions (square) {
	return allOpponentDefensives.map((m, index) => {
		if (m !== null && m.to === square && m.flags === 'd') {
			return m.from
		}
	}).filter(res => res !== undefined).map((move_index) => {
		return move_index
	})
}

function updateAimers() {
	if (!board) return

	function scanAimers(color) {
		var cols = 'abcdefgh'
		var rows = '12345678'
		var san = '', att = 0, aimers = {}
		for (var c=0; c<cols.length; c++) {
			for (var r=0; r<rows.length; r++) {
				san = cols[c]+rows[r]
				att = game.attacked_square(color,san)
				if (att > 0) {
					aimers[san] = att
				}
			}
		}
		return aimers
	}

	board.refreshWhiteAimers(scanAimers(game.WHITE))
	board.refreshBlackAimers(scanAimers(game.BLACK))
}

function deleteAimers() {
	board.refreshWhiteAimers({})
	board.refreshBlackAimers({})
}


// ---  ASSISTANCE CUSTOMIZER  -------------------------------------------------------

function setAssistanceParams () {
	if (gameStarted) {
		if (moveColor === 'white') {
			$('#whiteAssistance').show()
			$('#blackAssistance').hide()
			movers = moversW
			motions = motionsW
			attacks = attacksW
			fighters = fightersW
			threats = threatsW
			assailants = assailantsW
			guards = guardsW
			protectors = protectorsW
			opponentMovers = opponentMoversW
			opponentMotions = opponentMotionsW
			opponentGuards = opponentGuardsW
			opponentProtectors = opponentProtectorsW
			aimers = aimersW
			opponentAimers = opponentAimersW
		} else {
			$('#whiteAssistance').hide()
			$('#blackAssistance').show()
			movers = moversB
			motions = motionsB
			attacks = attacksB
			fighters = fightersB
			threats = threatsB
			assailants = assailantsB
			guards = guardsB
			protectors = protectorsB
			opponentMovers = opponentMoversB
			opponentMotions = opponentMotionsB
			opponentGuards = opponentGuardsB
			opponentProtectors = opponentProtectorsB
			aimers = aimersB
			opponentAimers = opponentAimersB
		}
	} else {
		$('#whiteAssistance').hide()
		$('#blackAssistance').hide()
	}
}


// ---  JQUERY INTERFACE  ------------------------------------------------------------

$('#clearBtn').on('click', function () {

	boardView = 'white'
	piecesView = 'standard'
	config.pieceTheme = 'img/standardsvg/{piece}.svg'
	board.orientation(boardView)
	board.clear(false)
	$warning.html('<br />')
	$('#endFen').val(emptyEndFen)
	updateStatus()
})

$('#initBtn').on('click', function () {

	boardView = 'white'
	piecesView = 'standard'
	config.pieceTheme = 'img/standardsvg/{piece}.svg'
	board.orientation(boardView)
	board.start(false)
	$warning.html('<br />')
	$('#endFen').val(defaultEndFen)
	updateStatus()
})

$('#startPlayBtn').on('click', function () {

	loadFen = board.fen()
	let endFen = $('#endFen').val().trim()
	if (loadFen === defaultFen && (endFen === defaultEndFen || endFen === '')) {
		loadFen = null
	} else {
		if (endFen === '') {
			if (loadFen === emptyFen) {
				endFen = emptyEndFen
			} else {
				endFen = defaultEndFen
			}
		}
		loadFen += ' '+endFen
	}

	var evalFen
	if (loadFen !== null) {
		evalFen = game.validate_fen(loadFen)
		if (!evalFen.valid) {
			$warning.html('wrong FEN: ' + evalFen.error)
		}
	}

	if (loadFen === null || evalFen.valid) {
		config.sparePieces = false
		board.drawSparePieces(config.sparePieces)
		gameStarted = true
		$('#play').show()
		$('#edit').hide()
		startPlay()
	}
})

$('#editBtn').on('click', function () {

	$('#play').hide()
	$('#edit').show()
	gameStarted = false
	if (autoPlay) stopPlay = true
	autoPlay = false
	$('#autoPlayBtn').show()
	// $('#randomPlayBtn').prop('disabled', false)
	$('#stockfishPlayBtn').prop('disabled', false)
	$('#undoPlayBtn').prop('disabled', false)
	$('#stopPlayBtn').hide()

	$('#endFen').val(game.fen().split(' ').splice(1).join(' '))

	config.sparePieces = true
	board.drawSparePieces(config.sparePieces)
	config.showWhiteAimers = false
	config.showBlackAimers = false

	setAssistanceParams()
	$warning.html('<br />')
	updateStatus()
	deleteHighlights()
})

$('#flipBoardBtn').on('click', function () {

	if (boardView !=='white') {
		boardView = 'white'
		board.orientation('white')
	} else {
		boardView = 'black'
		board.orientation('black')
	}
	drawHighlights()
})

$('#flipPiecesdBtn').on('click', function () {

	if (piecesView !== 'standard') {
		piecesView = 'standard'
		config.pieceTheme = 'img/standardsvg/{piece}.svg'
	} else
	if (piecesView !== 'rotate') {
		piecesView = 'rotate'
		config.pieceTheme = 'img/rotatesvg/{piece}.svg'
	}
	board.position(game.fen(), false)
	drawHighlights()
})

$('#undoPlayBtn').on('click', function () {

	game.undo()
	updateMoveColor()
	allMoves = game.moves({verbose: true})
	allDefensives = game.moves({defensive: true, verbose: true})
	allOpponentMoves = game.moves({opponent: true, verbose: true})
	allOpponentDefensives = game.moves({opponent: true, defensive: true, verbose: true})

	updateAimers()

	board.position(game.fen())
	updateCheckSquare()

	setAssistanceParams()
	$warning.html('<br />')
	updateStatus()
	drawHighlights()
})
/*
$('#randomPlayBtn').on('click', function () {

	makeRandomMove()
})
*/
$('#stockfishPlayBtn').on('click', function () {

	makeStockfishMove()
})

$('#autoPlayBtn').on('click', function () {

	autoPlay = true
	stopPlay = false
	$('#autoPlayBtn').hide()
	$('#stopPlayBtn').show()
	// $('#randomPlayBtn').prop('disabled', true)
	$('#stockfishPlayBtn').prop('disabled', true)
	$('#undoPlayBtn').prop('disabled', true)
	// makeRandomMove()
	makeStockfishMove()
})

$('#stopPlayBtn').on('click', function () {

	autoPlay = false
	stopPlay = true
	$('#autoPlayBtn').show()
	// $('#randomPlayBtn').prop('disabled', false)
	$('#stockfishPlayBtn').prop('disabled', false)
	$('#undoPlayBtn').prop('disabled', false)
	$('#stopPlayBtn').hide()
})

$('#restartBtn').on('click', function () {

	boardView = 'white'
	piecesView = 'standard'
	config.pieceTheme = 'img/standardsvg/{piece}.svg'
	loadFen = null
	board.orientation(boardView)
	if (autoPlay) stopPlay = true
	autoPlay = false
	$('#autoPlayBtn').show()
	// $('#randomPlayBtn').prop('disabled', false)
	$('#stockfishPlayBtn').prop('disabled', false)
	$('#undoPlayBtn').prop('disabled', false)
	$('#stopPlayBtn').hide()
	startPlay()
})

$('#loadFenBtn').on('click', function () {

	loadFen = $('#loadFen').val()
	$('#loadFen').val('')
	if (gameStarted) {
		var evalFen = (game ? game.validate_fen(loadFen) : {valid: false, error: 'game not started'})
		if (evalFen.valid) {
			startPlay()
		} else {
			$warning.html('wrong FEN: ' + evalFen.error)
		}
	} else {
		board.position(loadFen, false)
		$warning.html('<br />')
		updateStatus()
	}
})

function startPlay () {

	game.reset()
	if (loadFen !== null) {
		game.load(loadFen)
	}

	updateMoveColor()
	allMoves = game.moves({verbose: true})
	allDefensives = game.moves({defensive: true, verbose: true})
	allOpponentMoves = game.moves({opponent: true, verbose: true})
	allOpponentDefensives = game.moves({opponent: true, defensive: true, verbose: true})

	updateAimers()

	if (loadFen !== null) {
		board.position(loadFen, false)
	} else {
		board.start(false)
	}
	loadFen = null
	updateCheckSquare()

	setAssistanceParams()
	$warning.html('<br />')
	updateStatus()
	drawHighlights()
}


// ===================================================================================

if (game) {
	$('#notation').show()
	if (gameStarted) {
		allMoves = game.moves({verbose: true})
		allDefensives = game.moves({defensive: true, verbose: true})
		allOpponentMoves = game.moves({opponent: true, verbose: true})
		allOpponentDefensives = game.moves({opponent: true, defensive: true, verbose: true})

		updateAimers()

		$('#play').show()
		$('#edit').hide()
		setAssistanceParams()
		drawHighlights()
	} else {
		config.sparePieces = true
		board.drawSparePieces(config.sparePieces)
		$('#play').hide()
		$('#edit').show()
	}
	updateStatus()
}

if (false) {
	$warning.html(('ontouchstart' in document.documentElement?'You are playing on smartphone':'You are playing on computer'))
	$status.html('browser: '+$(window).width()+' x '+$(window).height()+
				'<br />document: '+$(document).width()+' x '+$(document).height()+
				'<br />screen: '+window.screen.width+' x '+window.screen.height)
}


// BACKLOG:
// highlight last moves with an arrow (or something else)
//     reprises sur trace+warning et warning dans displayStatus
// update highlight last move after undo
// highlight checkmate in one move
// highlight pinned piece
//>responsive : mobile font size increase + scroll screen + board full width
// improve highlight color for En passant with guards
// draw highlight in move order?

// double check info ?
// fix fen in edit mode when drop offboard (play/chessboard)
//?fix fen is invalid if opponent already in ckeck
// fix check info on opponent moves when current player check?
//>fix defensive moves without check+ (or capturex) info
// fix en passant attack when there is opponent guards

// FEN test
// r1bqkb1r/pppppppp/2n3n1/1P3p2/3p1P2/2N3N1/PPPPPPPP/R1BQKB1R w KQkq - 0 1
// k1r5/pp2ppb1/1n1pr1p1/7p/P7/1P1RP1N1/1BPP2PP/5R1K w - - 0 1
// r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 1 7
