import { motion } from 'motion/react';
import { CSSProperties } from 'react';
import * as Icons from 'lucide-react';
import { MindMapNode } from '../types';

interface MindMapProps {
  node: MindMapNode;
  level?: number;
}

const getLevelStyles = (level: number) => {
  switch (level) {
    case 0:
      return {
        container: "bg-white text-slate-800 shadow-[0_30px_60px_rgba(22,_163,_74,_0.25)] border-4 border-bio-green-600 rounded-[3rem] ring-8 ring-bio-green-50",
        label: "text-3xl font-serif font-black px-12 py-8 mb-0",
        icon: "w-16 h-16 text-bio-green-600 mb-4 animate-pulse",
        dot: "hidden",
        badge: "bg-bio-green-600 text-white text-[10px] px-4 py-1 rounded-full uppercase tracking-[0.2em] mb-4 font-black shadow-lg shadow-bio-green-600/30"
      };
    case 1:
      return {
        container: "bg-white text-slate-800 shadow-xl border-4 border-slate-100 rounded-[2rem] hover:border-bio-green-400 hover:shadow-bio-green-100/50",
        label: "text-xl font-bold px-8 py-5",
        icon: "w-10 h-10 mb-3",
        dot: "hidden",
        badge: "hidden"
      };
    default:
      return {
        container: "bg-white text-slate-700 border-2 border-slate-100 shadow-md rounded-2xl hover:border-bio-green-300",
        label: "text-sm font-bold px-5 py-3",
        icon: "w-6 h-6 mr-3",
        dot: "w-3 h-3 bg-bio-green-400 rounded-full mr-3 shadow-sm",
        badge: "hidden"
      };
  }
};

const LucideIcon = ({ name, className, style }: { name?: string; className?: string; style?: CSSProperties }) => {
  if (!name) return null;
  // @ts-ignore
  const IconComponent = Icons[name] || Icons.HelpCircle;
  return <IconComponent className={className} style={style} />;
};

export const MindMapItem = ({ node, level = 0 }: MindMapProps) => {
  const styles = getLevelStyles(level);
  const nodeColor = node.color || (level === 0 ? '#16a34a' : level === 1 ? '#16a34a' : '#94a3b8');
  
  return (
    <div className="flex flex-col items-center relative">
      {/* Node Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05, y: -8 }}
        className={`flex flex-col items-center transition-all cursor-default ${styles.container}`}
        style={node.color ? { 
          borderColor: (level === 0 || level === 1) ? node.color : undefined, 
          boxShadow: level === 0 ? `0 30px 60px ${node.color}25` : undefined 
        } : {}}
      >
        <div className={`flex flex-col items-center ${styles.label}`}>
          {styles.badge !== 'hidden' && <span className={styles.badge}>Chủ đề chính</span>}
          <div className="flex items-center">
            {styles.dot !== 'hidden' && <div className={styles.dot} style={node.color ? { backgroundColor: node.color } : {}} />}
            {level > 1 && <LucideIcon name={node.icon} className={styles.icon} style={node.color ? { color: node.color } : {}} />}
            <LucideIcon name={level <= 1 ? node.icon : undefined} className={styles.icon} style={node.color && level === 0 ? { color: node.color } : {}} />
            <span className="text-center">{node.label}</span>
          </div>
        </div>
      </motion.div>

      {/* Children Container */}
      {node.children && node.children.length > 0 && (
        <div className="flex flex-col items-center w-full">
          {/* Vertical Stem */}
          <div className="w-1 h-12 bg-bio-green-200" />
          
          <div className="flex gap-10 items-start relative px-10">
            {/* Horizontal Branching Line */}
            {node.children.length > 1 && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-bio-green-200 rounded-full mx-auto" 
                   style={{ 
                     width: `calc(100% - ${100 / node.children.length}%)`,
                     left: `${50 / node.children.length}%`,
                     right: `${50 / node.children.length}%`
                   }} />
            )}
            
            {node.children.map((child, idx) => (
              <div key={child.id} className="flex flex-col items-center relative pt-4">
                {/* Secondary Stems */}
                <div className="absolute top-0 w-1 h-4 bg-bio-green-200" />
                <MindMapItem node={child} level={level + 1} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
