"use client";

import { useParams, useRouter } from 'next/navigation';
import styles from '../../dashboard.module.css';
import { FaArrowLeft, FaNetworkWired, FaBug, FaDatabase } from 'react-icons/fa';

export default function ScenarioDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const scenarioId = params.id;

    return (
        <div className={styles.dashboardContainer}>
            {/* Navigation Header */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
                <button
                    onClick={() => router.back()}
                    style={{
                        background: 'transparent',
                        border: '1px solid rgba(255,255,255,0.2)',
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginRight: '1rem'
                    }}
                >
                    <FaArrowLeft /> Return to Analytics
                </button>
                <h2>Threat Intelligence Dossier: {scenarioId}</h2>
            </div>

            {/* Main Details Grid */}
            <div className={styles.mainGrid}>
                <section className={styles.glassCard}>
                    <div className={styles.cardHeader}>
                        <h3><FaNetworkWired className={styles.icon} /> Origin Telemetry</h3>
                        <span className={styles.threatLevel}>Severity: Critical</span>
                    </div>
                    <div style={{ padding: '1rem' }}>
                        <p><strong>Initial Vector Tracker:</strong> Unauthorized elevation detected through unsecured endpoint perimeter APIs.</p>
                        <p><strong>Predicted Evolution:</strong> Models suggest secondary payload drop targeting localized system database nodes within 24 hours.</p>
                        <p><strong>Actionable Advice:</strong> Incorporate these specific anomaly signatures back into the simulation generator to adapt your environment's predictive model.</p>
                    </div>
                </section>

                <section className={styles.glassCard}>
                    <div className={styles.cardHeader}>
                        <h3><FaBug className={styles.icon} /> Deep Forensic Analysis</h3>
                    </div>
                    <div style={{ padding: '1rem' }}>
                        <p>The deployed malicious scripts exploit CVE-2025-XXXX, primarily impacting legacy authentication frameworks. Sandboxing results confirm reverse-shell capabilities combined with exfiltration routing over HTTPS tunneling.</p>
                    </div>
                </section>
            </div>

            {/* Refinement Actions */}
            <div style={{ marginTop: '2rem' }}>
                <section className={styles.glassCard}>
                    <div className={styles.cardHeader}>
                        <h3><FaDatabase className={styles.icon} /> Mitigation & Prevention Measures</h3>
                    </div>
                    <div style={{ padding: '1rem' }}>
                        <p>Follow these established protocol steps to secure the environment against documented attack vectors:</p>
                        <ol>
                            <li><strong>Isolate Affected Nodes:</strong> Subnet affected hosts and remove vulnerable endpoints from primary routing.</li>
                            <li><strong>Revoke Compromised Credentials:</strong> Immediately invalidate exposed access tokens and rotate corresponding API keys.</li>
                            <li><strong>Patch Vulnerabilities:</strong> Deploy temporary firewall rules against known IP ranges and upgrade targeted service packages.</li>
                        </ol>
                    </div>
                </section>
            </div>
        </div>
    );
}
