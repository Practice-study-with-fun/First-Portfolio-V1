"use client";

export default function Loading() {
	return (
		<div className="loading-root ml-[800%]" role="status" aria-live="polite" aria-busy="true">
			<div className="spinner" aria-hidden="true">
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
			</div>
			<span className="sr-only">Loading…</span>
			<style jsx>{`
				.loading-root {
					display: grid;
					place-items: center;
					min-height: 100dvh;
					width: 100%;
					background: white;
					color: #0a66ff;
				}

				/* Accessible offscreen text */
				.sr-only {
					position: absolute;
					width: 1px;
					height: 1px;
					padding: 0;
					margin: -1px;
					overflow: hidden;
					clip: rect(0, 0, 0, 0);
					white-space: nowrap;
					border: 0;
				}

				/* 12-dot spinner */
				.spinner {
					position: relative;
					width: 80px;
					height: 80px;
				}
				.spinner div {
					transform-origin: 40px 40px;
					animation: spinnerFade 1.2s linear infinite;
				}
				.spinner div:after {
					content: "";
					display: block;
					position: absolute;
					top: 3px;
					left: 37px;
					width: 6px;
					height: 18px;
					border-radius: 3px;
					background: #0a66ff; /* blue */
				}
				.spinner div:nth-child(1) { transform: rotate(0deg); animation-delay: -1.1s; }
				.spinner div:nth-child(2) { transform: rotate(30deg); animation-delay: -1s; }
				.spinner div:nth-child(3) { transform: rotate(60deg); animation-delay: -0.9s; }
				.spinner div:nth-child(4) { transform: rotate(90deg); animation-delay: -0.8s; }
				.spinner div:nth-child(5) { transform: rotate(120deg); animation-delay: -0.7s; }
				.spinner div:nth-child(6) { transform: rotate(150deg); animation-delay: -0.6s; }
				.spinner div:nth-child(7) { transform: rotate(180deg); animation-delay: -0.5s; }
				.spinner div:nth-child(8) { transform: rotate(210deg); animation-delay: -0.4s; }
				.spinner div:nth-child(9) { transform: rotate(240deg); animation-delay: -0.3s; }
				.spinner div:nth-child(10) { transform: rotate(270deg); animation-delay: -0.2s; }
				.spinner div:nth-child(11) { transform: rotate(300deg); animation-delay: -0.1s; }
				.spinner div:nth-child(12) { transform: rotate(330deg); animation-delay: 0s; }

				@keyframes spinnerFade {
					0% { opacity: 1; }
					100% { opacity: 0; }
				}
			`}</style>
		</div>
	);
}


