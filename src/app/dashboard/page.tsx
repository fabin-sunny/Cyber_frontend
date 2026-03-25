"use client";

import { useState } from "react";
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { FaShieldAlt, FaExclamationTriangle, FaServer, FaUserSecret } from "react-icons/fa";
import styles from "./dashboard.module.css";

const sectors = [
    "Government", "Finance", "Technology", "Healthcare", "Education", "Retail", "Telecom"
];

const attackTypes = [
    "Ransomware", "Phishing", "Malware Infection", "Data Breach", "Vulnerability Exploitation", "Credential Theft", "DDoS"
];

// Mock historical data (Past 6 months + 1 future predicted month)
const mockTrendData = [
    { month: "Sep", incidents: 45, predicted: 45 },
    { month: "Oct", incidents: 52, predicted: 52 },
    { month: "Nov", incidents: 38, predicted: 38 },
    { month: "Dec", incidents: 65, predicted: 65 },
    { month: "Jan", incidents: 48, predicted: 48 },
    { month: "Feb", incidents: 70, predicted: 70 },
    { month: "Mar (Pred)", incidents: null, predicted: 85 }, // Future prediction
];

export default function DashboardPage() {
    const [selectedSector, setSelectedSector] = useState(sectors[0]);
    const [selectedAttack, setSelectedAttack] = useState(attackTypes[0]);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleSimulate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
        }, 1000);
    };

    return (
        <div className={styles.dashboardContainer}>

            {/* Top Control Panel */}
            <section className={styles.controlPanel}>
                <div className={styles.cardHeader}>
                    <h2><FaServer className={styles.icon} /> Simulation Parameters</h2>
                    <span className={styles.badge}>Live Global Data</span>
                </div>

                <div className={styles.controlsGrid}>
                    <div className={styles.inputGroup}>
                        <label>Target Sector ({sectors.length})</label>
                        <div className={styles.selectWrapper}>
                            <select
                                value={selectedSector}
                                onChange={(e) => setSelectedSector(e.target.value)}
                                className={styles.select}
                            >
                                {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Attack Vector ({attackTypes.length})</label>
                        <div className={styles.selectWrapper}>
                            <select
                                value={selectedAttack}
                                onChange={(e) => setSelectedAttack(e.target.value)}
                                className={styles.select}
                            >
                                {attackTypes.map(a => <option key={a} value={a}>{a}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className={styles.actionGroup}>
                        <button
                            className={`${styles.simulateBtn} ${isGenerating ? styles.generating : ''}`}
                            onClick={handleSimulate}
                            disabled={isGenerating}
                        >
                            {isGenerating ? "Analyzing Patterns..." : "Run Prediction Model"}
                        </button>
                    </div>
                </div>
            </section>

            <div className={styles.mainGrid}>

                {/* Graph Section */}
                <section className={`${styles.glassCard} ${styles.chartSection}`}>
                    <div className={styles.cardHeader}>
                        <h3>Trend Analysis & Prediction</h3>
                        <span className={styles.threatLevel}>High Risk Trend</span>
                    </div>

                    <div className={styles.chartWrapper}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockTrendData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00d2ff" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ff007f" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ff007f" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="month" stroke="#a0a5b5" axisLine={false} tickLine={false} />
                                <YAxis stroke="#a0a5b5" axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(10, 15, 30, 0.9)', border: '1px solid #00d2ff', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Area
                                    type="monotone"
                                    dataKey="incidents"
                                    name="Recorded Incidents"
                                    stroke="#00d2ff"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorIncidents)"
                                    activeDot={{ r: 6, fill: '#00d2ff', stroke: '#fff' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="predicted"
                                    name="AI Prediction Model"
                                    stroke="#ff007f"
                                    strokeWidth={3}
                                    strokeDasharray="5 5"
                                    fillOpacity={1}
                                    fill="url(#colorPredicted)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                {/* Scenario Generation Section */}
                <section className={`${styles.glassCard} ${styles.scenarioSection}`}>
                    <div className={styles.cardHeader}>
                        <h3><FaUserSecret className={styles.icon} /> Exercise Scenario Generator</h3>
                    </div>

                    <div className={`${styles.scenarioContent} ${isGenerating ? styles.blur : ''}`}>
                        <div className={styles.scenarioHeader}>
                            <div className={styles.scenarioTags}>
                                <span className={styles.tagSector}>{selectedSector}</span>
                                <span className={styles.tagAttack}>{selectedAttack}</span>
                            </div>
                            <div className={styles.severity}>Severity: Critical</div>
                        </div>

                        <div className={styles.scenarioBody}>
                            <h4>AI Insight: Predicted Attack Vectors</h4>
                            <p>
                                <strong>[AI Analysis Complete]</strong> Based on recent telemetry data, dark web chatter, and predictive modeling, the <strong>{selectedSector}</strong> sector exhibits a 87% probability of encountering advanced <strong>{selectedAttack}</strong> campaigns in the immediate future.
                            </p>

                            <div className={styles.exerciseBox}>
                                <h5><FaExclamationTriangle /> AI-Simulated Incident Timeline</h5>
                                <ul>
                                    <li><strong>Phase 1 (Initial Access):</strong> AI detects anomalous behavior consistent with {selectedAttack} entry vectors.</li>
                                    <li><strong>Phase 2 (Execution):</strong> Machine learning models identify deviations in standard execution policies and lateral movement attempts.</li>
                                    <li><strong>Phase 3 (Impact):</strong> Projected spread of {selectedAttack} payload simulated against current defensive posture.</li>
                                </ul>
                            </div>

                            <div className={styles.remedyBox}>
                                <h5><FaShieldAlt /> AI-Recommended Remedies</h5>
                                <ul>
                                    <li>Enforce strict Zero Trust Architecture (ZTA) across all critical endpoints.</li>
                                    <li>Deploy AI-driven behavioral analytics on internal traffic to detect lateral movement.</li>
                                    <li>Initiate automated playbook for {selectedAttack} mitigation strategies.</li>
                                </ul>
                            </div>

                            <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                                <button
                                    className={styles.simulateBtn}
                                    style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                                    onClick={() => window.location.href = '/dashboard/scenario/ai-sim-123'}
                                >
                                    Explore More
                                </button>
                            </div>
                        </div>
                    </div>

                    {isGenerating && (
                        <div className={styles.scanningOverlay}>
                            <div className={styles.scannerLine}></div>
                            <span>Synthesizing Intelligence...</span>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
