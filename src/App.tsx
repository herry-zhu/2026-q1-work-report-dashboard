import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, ArrowDown, Plus, Search, CheckSquare, Settings, Image as ImageIcon, FileText, Video, Mic, Terminal, Layers, Loader2, X } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

export default function App() {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [imgBase64, setImgBase64] = useState<string>('/v-pro-studio.png');
  const [modalContent, setModalContent] = useState<{ title: string; content: string; image?: string } | null>(null);

  useEffect(() => {
    // Try to load local image first, fallback to placeholder if not available
    const loadImage = async () => {
      try {
        const response = await fetch('/v-pro-studio.png');
        if (response.ok) {
          const blob = await response.blob();
          const reader = new FileReader();
          reader.onloadend = () => {
            setImgBase64(reader.result as string);
          };
          reader.readAsDataURL(blob);
        }
      } catch (e) {
        console.log('Using default image path');
      }
    };
    loadImage();
  }, []);

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    setIsGenerating(true);
    
    try {
      // Wait for all fonts and images to be fully loaded
      await document.fonts.ready;
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const dataUrl = await toPng(reportRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#e5e5e5',
        imagePlaceholder: undefined,
        cacheBust: true,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
          visibility: 'visible'
        },
        filter: (node) => {
          // Exclude video elements as they cause cross-origin errors
          if (node instanceof HTMLVideoElement) return false;
          return true;
        }
      });
      
      // Create PDF with proper dimensions
      const pdfWidth = reportRef.current.offsetWidth;
      const pdfHeight = reportRef.current.offsetHeight;
      const orientation = pdfWidth > pdfHeight ? 'landscape' : 'portrait';
      
      const pdf = new jsPDF({
        orientation,
        unit: 'px',
        format: [pdfHeight, pdfWidth]
      });

      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('2026_Q1_述职报告.pdf');
    } catch (error) {
      console.error('Failed to generate PDF', error);
      alert('生成 PDF 失败，请稍后重试');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#e5e5e5] text-[#111] font-mono p-4 md:p-8 flex justify-center">
      <div ref={reportRef} className="w-full max-w-[1400px] border border-[#111] bg-[#e5e5e5] relative shadow-2xl">
        {/* Top Nav */}
        <header className="grid grid-cols-1 md:grid-cols-4 border-b border-[#111] text-sm">
          <div className="p-4 border-b md:border-b-0 md:border-r border-[#111] flex items-center font-bold">
            <div className="w-4 h-4 bg-[#ff5500] mr-2"></div>
            ZH_REPORT
          </div>
          <div className="p-4 border-b md:border-b-0 md:border-r border-[#111] flex items-center font-sans">
            ← 返回工作台
          </div>
          <div className="p-4 border-b md:border-b-0 md:border-r border-[#111] flex items-center justify-center gap-4 font-sans font-bold">
            <span className="border-b border-b-2 border-[#111] pb-1">Q1 述职报告</span>
            <span className="text-gray-500 hover:text-[#111] cursor-pointer transition-colors">Q2 规划</span>
          </div>
          <div className="p-4 flex items-center justify-between bg-[#e5e5e5]">
            <span>:: 2026</span>
            <button 
              onClick={handleDownloadPDF}
              disabled={isGenerating}
              className="bg-[#ff5500] text-white px-4 py-1 text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors font-sans flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  生成中...
                </>
              ) : (
                '下载 PDF'
              )}
            </button>
          </div>
        </header>

        {/* Hero Title */}
        <div className="border-b border-[#111] p-4 md:p-8 relative overflow-hidden bg-white">
           <h1 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase" style={{ fontFamily: 'Impact, sans-serif' }}>
             2026_Q1_报告
           </h1>
           <p className="mt-4 text-xl md:text-2xl font-bold font-sans">2026年第一季度工作述职报告</p>
           <Crosshair className="top-2 left-2" />
           <Crosshair className="bottom-2 right-2" />
        </div>

        {/* 一、基本信息 & 二、第一季度工作概览 */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#111]">
          {/* Basic Info */}
          <div className="p-6 border-b md:border-b-0 md:border-r border-[#111] relative bg-[#f4f4f4]">
            <SectionHeader title="一、基本信息" />
            <ul className="mt-6 space-y-4 text-sm font-sans">
              <li className="flex gap-2"><span className="font-bold whitespace-nowrap">姓名：</span> 祝鹤</li>
              <li className="flex gap-2"><span className="font-bold whitespace-nowrap">述职周期：</span> 2026年 Q1 (1月-3月)</li>
              <li className="flex gap-2 flex-col">
                <span className="font-bold">核心职责：</span>
                <span className="text-gray-700 leading-relaxed bg-white p-2 border border-[#111]">AI 工具开发、AI 视频生成工作流设计、批量自动化生产工具开发、提示词系统设计</span>
              </li>
            </ul>
          </div>

          {/* Overview */}
          <div className="p-6 md:col-span-2 relative bg-white">
            <SectionHeader title="二、第一季度工作概览" />
            <div className="mt-6 p-4 border-l-4 border-[#ff5500] bg-[#f9f9f9] font-sans text-lg">
              Q1 共完成 <strong>4 个核心项目/模块</strong> 的开发与交付，涵盖 AI 动画视频生产全链路——从剧本生成、风格定义、角色与场景资源创建，到分镜编排、图像生成、视频生成及后期合成。
            </div>
            
            {/* Metrics Dashboard */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="border-2 border-[#111] p-4 bg-[#fdfdfd] shadow-[4px_4px_0px_#111]">
                <div className="text-sm font-bold mb-1 text-gray-600">累计生成图片</div>
                <div className="text-4xl font-black font-mono">600+</div>
                <div className="text-xs text-gray-500 mt-2 font-mono">为情景会话配图生成提升效率</div>
              </div>
              <div className="border-2 border-[#111] p-4 bg-[#fdfdfd] shadow-[4px_4px_0px_#111]">
                <div className="text-sm font-bold mb-1 text-gray-600">自动化覆盖率</div>
                <div className="text-4xl font-black font-mono">85%</div>
                <div className="w-full bg-gray-200 h-2 mt-2 border border-[#111]">
                  <div className="bg-[#ff5500] h-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="border-2 border-[#111] p-4 bg-[#fdfdfd] shadow-[4px_4px_0px_#111]">
                <div className="text-sm font-bold mb-1 text-gray-600">API 成功率</div>
                <div className="text-4xl font-black font-mono">99.8%</div>
                <div className="text-xs text-gray-500 mt-2 font-mono">基于多提供商回退机制</div>
              </div>
            </div>

            {/* Projects Table */}
            <div className="mt-6">
              <table className="w-full text-left border-collapse border border-[#111] font-sans text-sm break-words">
                <thead>
                  <tr className="bg-[#111] text-white">
                    <th className="p-3 border border-[#111]">#</th>
                    <th className="p-3 border border-[#111]">项目名称</th>
                    <th className="p-3 border border-[#111]">技术栈</th>
                    <th className="p-3 border border-[#111]">交付状态</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-[#f4f4f4]">
                    <td className="p-3 border border-[#111] font-mono">1</td>
                    <td className="p-3 border border-[#111] font-bold">AI 导演动画工作流软件 (v-pro-studio)</td>
                    <td className="p-3 border border-[#111]">React + TypeScript + Vite + Go+Tauri</td>
                    <td className="p-3 border border-[#111] text-green-600 font-bold">✅ 完成</td>
                  </tr>
                  <tr className="hover:bg-[#f4f4f4]">
                    <td className="p-3 border border-[#111] font-mono">2</td>
                    <td className="p-3 border border-[#111] font-bold">批量生产情景会话生图提示词工具 (国际+中东)</td>
                    <td className="p-3 border border-[#111]">Go + AI Models</td>
                    <td className="p-3 border border-[#111] text-green-600 font-bold">✅ 完成</td>
                  </tr>
                  <tr className="hover:bg-[#f4f4f4]">
                    <td className="p-3 border border-[#111] font-mono">3</td>
                    <td className="p-3 border border-[#111] font-bold">批量生产情景会话图片工具 (国际+中东)</td>
                    <td className="p-3 border border-[#111]">Go + AI Models</td>
                    <td className="p-3 border border-[#111] text-green-600 font-bold">✅ 完成</td>
                  </tr>
                  <tr className="hover:bg-[#f4f4f4]">
                    <td className="p-3 border border-[#111] font-mono">4</td>
                    <td className="p-3 border border-[#111] font-bold">旧版 AI 导演软件 (51-bookstore 2.1)</td>
                    <td className="p-3 border border-[#111]">Go + Vue + Electron</td>
                    <td className="p-3 border border-[#111] text-green-600 font-bold">✅ 完成</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 三、重点项目详述 */}
        <div className="border-b border-[#111] bg-[#e5e5e5]">
          <div className="p-6 border-b border-[#111] bg-[#111] text-white">
            <h2 className="text-2xl font-bold font-sans">三、重点项目详述</h2>
          </div>

          {/* 3.1 v-pro-studio */}
          <div className="p-6 md:p-8 border-b border-[#111] bg-white">
            <h3 className="text-xl font-bold font-sans mb-4 flex items-center gap-2">
              <span className="bg-[#ff5500] text-white px-2 py-1 text-sm">3.1</span>
              AI 导演动画工作流软件 (v-pro-studio)
            </h3>
            <p className="font-sans mb-6 bg-[#f4f4f4] p-4 border border-[#111]">
              <strong>项目定位：</strong> 面向 AI 动画视频生产的一站式工作流软件，支持从剧本创作 → 风格定义 → 角色/场景提取 → 分镜编排 → 图像/视频生成的完整链路。
            </p>

            {/* Media Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="border-2 border-[#111] p-2 bg-white shadow-[4px_4px_0px_#111] flex flex-col">
                <div className="flex-grow border border-[#111] bg-[#f4f4f4] flex items-center justify-center overflow-hidden aspect-video">
                  <img 
                    src={imgBase64} 
                    alt="v-pro-studio interface" 
                    className="w-full h-full object-contain max-w-full max-h-full"
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                  />
                </div>
                <div className="text-center text-sm font-bold mt-2 font-sans">软件界面展示</div>
              </div>
              <div className="border-2 border-[#111] p-2 bg-white shadow-[4px_4px_0px_#111] flex flex-col">
                <div className="flex-grow border border-[#111] bg-[#111] flex items-center justify-center overflow-hidden aspect-video">
                  <video 
                    src="/video-demo.mp4" 
                    controls 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center text-sm font-bold mt-2 font-sans">生成视频演示</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Tech Architecture */}
              <div>
                <h4 className="font-bold font-sans mb-4 border-b-2 border-[#111] inline-block pb-1">技术架构</h4>
                <div className="grid grid-cols-2 gap-4 font-sans text-sm">
                  <div className="border border-[#111] p-4">
                    <strong className="block mb-2 text-[#ff5500]">前端</strong>
                    <ul className="space-y-1">
                      <li>• React 19 + TypeScript</li>
                      <li>• Vite 6 构建</li>
                      <li>• TailwindCSS 4 样式</li>
                      <li>• lucide-react 图标</li>
                    </ul>
                  </div>
                  <div className="border border-[#111] p-4">
                    <strong className="block mb-2 text-[#ff5500]">后端 & 软件开发</strong>
                    <ul className="space-y-1">
                      <li>• Go 语言 (旧版基座)</li>
                      <li>• GORM ORM 框架</li>
                      <li>• Tauri (轻量化应用)</li>
                      <li>• 多 AI 提供商集成</li>
                      <li>• 异步任务管理系统</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* AI Model Matrix */}
              <div>
                <h4 className="font-bold font-sans mb-4 border-b-2 border-[#111] inline-block pb-1">AI 模型集成矩阵</h4>
                <div className="grid grid-cols-2 gap-4 font-sans text-xs">
                  <div className="border border-[#111] p-3 bg-[#f9f9f9]">
                    <strong className="block mb-2 flex items-center gap-1"><FileText className="w-4 h-4"/> 文本生成</strong>
                    <ul className="space-y-1 text-gray-700">
                      <li>• OpenAI (GPT-4 / 3.5)</li>
                      <li>• Google Gemini (2.5-Pro)</li>
                      <li>• 火山引擎·豆包 (Seed-1.6)</li>
                    </ul>
                  </div>
                  <div className="border border-[#111] p-3 bg-[#f9f9f9]">
                    <strong className="block mb-2 flex items-center gap-1"><ImageIcon className="w-4 h-4"/> 图像生成</strong>
                    <ul className="space-y-1 text-gray-700">
                      <li>• OpenAI DALL·E 3</li>
                      <li>• Google Gemini Image</li>
                      <li>• Grsai (nano-banana-pro)</li>
                      <li>• 火山引擎·豆包 (Seedream-4.5)</li>
                    </ul>
                  </div>
                  <div className="border border-[#111] p-3 bg-[#f9f9f9]">
                    <strong className="block mb-2 flex items-center gap-1"><Video className="w-4 h-4"/> 视频生成</strong>
                    <ul className="space-y-1 text-gray-700">
                      <li>• OpenAI Sora-2 / Pro</li>
                      <li>• Grsai Veo 3.1</li>
                      <li>• 火山引擎 Seedance 1.5</li>
                      <li>• 可灵 Kling Omnia</li>
                    </ul>
                  </div>
                  <div className="border border-[#111] p-3 bg-[#f9f9f9]">
                    <strong className="block mb-2 flex items-center gap-1"><Mic className="w-4 h-4"/> 语音合成</strong>
                    <ul className="space-y-1 text-gray-700">
                      <li>• OpenAI TTS (tts-1 / hd)</li>
                      <li>• MiniMax (speech-2.6-hd)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Workflow Diagram */}
            <h4 className="font-bold font-sans mb-4 border-b-2 border-[#111] inline-block pb-1">AI 导演核心工作流</h4>
            <div className="mb-8 border-2 border-[#111] bg-[#f9f9f9] p-4 md:p-6">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-2 font-sans text-sm font-bold text-center">
                <div className="w-full lg:flex-1 border-2 border-[#111] bg-white p-3 relative">
                  <div className="absolute -top-3 -left-3 bg-[#ff5500] text-white w-6 h-6 flex items-center justify-center border border-[#111]">1</div>
                  剧本解析
                  <div className="text-xs font-normal text-gray-500 mt-1">LLM 提取角色/场景</div>
                </div>
                <ArrowRight className="hidden lg:block text-[#ff5500] shrink-0" />
                <ArrowDown className="lg:hidden text-[#ff5500] shrink-0" />
                <div className="w-full lg:flex-1 border-2 border-[#111] bg-white p-3 relative">
                  <div className="absolute -top-3 -left-3 bg-[#111] text-white w-6 h-6 flex items-center justify-center border border-[#111]">2</div>
                  风格定义
                  <div className="text-xs font-normal text-gray-500 mt-1">风格卡片系统注入</div>
                </div>
                <ArrowRight className="hidden lg:block text-[#ff5500] shrink-0" />
                <ArrowDown className="lg:hidden text-[#ff5500] shrink-0" />
                <div className="w-full lg:flex-1 border-2 border-[#111] bg-white p-3 relative">
                  <div className="absolute -top-3 -left-3 bg-[#111] text-white w-6 h-6 flex items-center justify-center border border-[#111]">3</div>
                  分镜编排
                  <div className="text-xs font-normal text-gray-500 mt-1">动态提示词生成</div>
                </div>
                <ArrowRight className="hidden lg:block text-[#ff5500] shrink-0" />
                <ArrowDown className="lg:hidden text-[#ff5500] shrink-0" />
                <div className="w-full lg:flex-1 border-2 border-[#111] bg-white p-3 relative">
                  <div className="absolute -top-3 -left-3 bg-[#111] text-white w-6 h-6 flex items-center justify-center border border-[#111]">4</div>
                  多模态生成
                  <div className="text-xs font-normal text-gray-500 mt-1">图/文/音/视频并发</div>
                </div>
                <ArrowRight className="hidden lg:block text-[#ff5500] shrink-0" />
                <ArrowDown className="lg:hidden text-[#ff5500] shrink-0" />
                <div className="w-full lg:flex-1 border-2 border-[#111] bg-[#ff5500] text-white p-3 relative">
                  <div className="absolute -top-3 -left-3 bg-white text-[#111] w-6 h-6 flex items-center justify-center border border-[#111]">5</div>
                  后期合成
                  <div className="text-xs font-normal text-white/80 mt-1">时间轴对齐与导出</div>
                </div>
              </div>
            </div>

            {/* Workflow Step Screenshots */}
            <h4 className="font-bold font-sans mb-4 border-b-2 border-[#111] inline-block pb-1">工作流界面展示</h4>
            <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-2 border-[#111] bg-white shadow-[4px_4px_0px_#111]">
                <div className="p-2 bg-[#f4f4f4] border-b border-[#111]">
                  <span className="text-xs font-bold font-sans">步骤 1-2：剧本解析 & 风格定义</span>
                </div>
                <div className="p-2">
                  <img src="/step-1-2.png" alt="步骤1-2：剧本解析和风格定义" className="w-full h-auto object-contain" />
                </div>
              </div>
              <div className="border-2 border-[#111] bg-white shadow-[4px_4px_0px_#111]">
                <div className="p-2 bg-[#f4f4f4] border-b border-[#111]">
                  <span className="text-xs font-bold font-sans">步骤 3：分镜编排</span>
                </div>
                <div className="p-2">
                  <img src="/step-3.png" alt="步骤3：分镜编排" className="w-full h-auto object-contain" />
                </div>
              </div>
              <div className="border-2 border-[#111] bg-white shadow-[4px_4px_0px_#111]">
                <div className="p-2 bg-[#f4f4f4] border-b border-[#111]">
                  <span className="text-xs font-bold font-sans">步骤 4：多模态生成</span>
                </div>
                <div className="p-2">
                  <img src="/step-4.png" alt="步骤4：多模态生成" className="w-full h-auto object-contain" />
                </div>
              </div>
              <div className="border-2 border-[#111] bg-white shadow-[4px_4px_0px_#111]">
                <div className="p-2 bg-[#f4f4f4] border-b border-[#111]">
                  <span className="text-xs font-bold font-sans">步骤 5：后期合成 & 资产交付</span>
                </div>
                <div className="p-2">
                  <img src="/step-5.png" alt="步骤5：后期合成和资产交付" className="w-full h-auto object-contain" />
                </div>
              </div>
            </div>

            {/* Core Modules Table */}
            <h4 className="font-bold font-sans mb-4 border-b-2 border-[#111] inline-block pb-1">核心功能模块</h4>
            <div className="">
              <table className="w-full text-left border-collapse border border-[#111] font-sans text-sm break-words">
                <thead>
                  <tr className="bg-[#e5e5e5]">
                    <th className="p-3 border border-[#111] w-1/3">模块</th>
                    <th className="p-3 border border-[#111]">功能描述</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['剧本编剧系统', 'AI 辅助剧本创作，自动提取角色、场景'],
                    ['风格卡片系统', '定义和管理项目画风，支持多种风格切换'],
                    ['角色与场景管理', '角色/场景图片生成与提示词优化'],
                    ['分镜编排', '动态分镜提示词系统，自动化分镜生成'],
                    ['AI 图像/视频/语音生成', '集成 OpenAI, Gemini, Grsai, 火山引擎, 可灵, MiniMax 等多个提供商'],
                    ['AI 模型管理后台', '统一的 AI 服务配置管理系统'],
                    ['项目管理 & 多工作流', '作品管理、项目设置、多宫格故事创作；多工作流切换，可适配不同创作任务']
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-[#f4f4f4]">
                      <td className="p-3 border border-[#111] font-bold">{row[0]}</td>
                      <td className="p-3 border border-[#111] text-gray-700">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Config System & Batch Tools */}
          <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#111]">
            {/* AI Config System */}
            <div className="p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#111] bg-[#fdfdfd]">
              <h3 className="text-xl font-bold font-sans mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#ff5500]" /> AI 服务配置管理系统
              </h3>
              <p className="font-sans text-sm mb-4 text-gray-700">自主设计并实现了一套 AI 模型统一配置与管理平台，支持：</p>
              <ul className="space-y-2 font-sans text-sm mb-8">
                <li>✅ 多服务类型抽象 (Text / Image / Video / Audio)</li>
                <li>✅ 多提供商动态切换 (OpenAI / Gemini / Grsai / 火山引擎 / MiniMax / 可灵)</li>
                <li>✅ 优先级机制与回退策略</li>
                <li>✅ 连接测试与在线验证</li>
                <li>✅ RESTful API 设计，支持前后端分离开发</li>
                <li>✅ 函数式选项模式，灵活扩展</li>
              </ul>

              {/* Flowchart CSS Recreation */}
              <div className="border-2 border-[#111] p-4 bg-[#e5e5e5] flex flex-col items-center font-sans text-xs font-bold mb-6">
                <div className="bg-white border-2 border-[#111] px-4 py-2 text-center w-full sm:w-auto">前端应用</div>
                <ArrowDown className="my-2" />
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                  <div className="bg-white border-2 border-[#111] px-4 py-2 text-center w-full sm:w-1/2">AI配置管理界面</div>
                  <div className="bg-white border-2 border-[#111] px-4 py-2 text-center w-full sm:w-1/2">API调用层</div>
                </div>
                <ArrowDown className="my-2" />
                <div className="bg-white border-2 border-[#111] px-8 py-2 text-center w-full sm:w-auto">AI服务层</div>
                <ArrowDown className="my-2" />
                <div className="flex flex-wrap gap-2 justify-center">
                  <div className="bg-white border border-[#111] px-2 py-1 text-center flex-1 sm:flex-none min-w-[100px]">OpenAI客户端</div>
                  <div className="bg-white border border-[#111] px-2 py-1 text-center flex-1 sm:flex-none min-w-[100px]">Gemini客户端</div>
                  <div className="bg-white border border-[#111] px-2 py-1 text-center flex-1 sm:flex-none min-w-[100px]">Grsai客户端</div>
                  <div className="bg-white border border-[#111] px-2 py-1 text-center flex-1 sm:flex-none min-w-[100px]">火山引擎客户端</div>
                  <div className="bg-white border border-[#111] px-2 py-1 text-center flex-1 sm:flex-none min-w-[100px]">MiniMax客户端</div>
                </div>
              </div>

              {/* AI Config Interface Screenshot */}
              <div className="border-2 border-[#111] bg-white shadow-[4px_4px_0px_#111]">
                <div className="p-2 bg-[#f4f4f4] border-b border-[#111]">
                  <span className="text-xs font-bold font-sans">AI 配置管理界面</span>
                </div>
                <div className="p-2">
                  <img 
                    src="/ai-config.png" 
                    alt="AI 配置管理界面" 
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Batch Tools */}
            <div className="p-6 md:p-8 bg-white">
              <h3 className="text-xl font-bold font-sans mb-4 flex items-center gap-2">
                <span className="bg-[#ff5500] text-white px-2 py-1 text-sm">3.2 & 3.3</span>
                批量生产自动化工具
              </h3>
              
              <div className="mb-6">
                <h4 className="font-bold font-sans mb-2">批量生图提示词工具</h4>
                <p className="font-sans text-sm bg-[#f4f4f4] p-3 border border-[#111] mb-3">
                  <strong>定位：</strong> 自动化批量生成情景会话场景的图片提示词，替代人工手写。
                </p>
                <ul className="list-disc pl-5 font-sans text-sm text-gray-700 space-y-1">
                  <li>批量输入情景描述，自动调用 LLM 生成高质量英文提示词</li>
                  <li>支持风格参数注入（画风、光线、构图等维度）</li>
                  <li>提示词优化规则引擎：自动适配不同生图模型的最佳实践</li>
                  <li>输出结构化 JSON，直接对接图像生成 API</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold font-sans mb-2">批量图片生成工具</h4>
                <p className="font-sans text-sm bg-[#f4f4f4] p-3 border border-[#111] mb-3">
                  <strong>定位：</strong> 在提示词生成的基础上，打通完整的「文本 → 批量图像」生产链路。
                </p>
                
                {/* Batch Production Results Showcase */}
                <div className="mb-6 border-2 border-[#111] bg-white shadow-[4px_4px_0px_#111]">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div className="border-b md:border-b-0 md:border-r border-[#111] cursor-pointer hover:opacity-90 transition-opacity" onClick={() => setModalContent({ title: '国际业务线配图展示', content: '', image: '/batch-production-2.png' })}>
                      <div className="p-2 bg-[#f4f4f4] border-b border-[#111]">
                        <span className="text-xs font-bold font-sans">国际业务线配图展示</span>
                      </div>
                      <div className="p-2">
                        <img 
                          src="/batch-production-2.png" 
                          alt="国际业务线情景会话配图" 
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    </div>
                    <div className="cursor-pointer hover:opacity-90 transition-opacity" onClick={() => setModalContent({ title: '中东业务线配图展示', content: '', image: '/batch-production-1.png' })}>
                      <div className="p-2 bg-[#f4f4f4] border-b border-[#111]">
                        <span className="text-xs font-bold font-sans">中东业务线配图展示</span>
                      </div>
                      <div className="p-2">
                        <img 
                          src="/batch-production-1.png" 
                          alt="中东业务线情景会话配图" 
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-[#ff5500] text-white border-t border-[#111]">
                    <p className="font-sans text-sm font-bold">
                      📊 批量生产成果：共生成 625 张情景会话配图，覆盖国际 + 中东业务线，整体提效 80%，大幅降低了人工书写提示词和图片生成的时间
                    </p>
                  </div>
                </div>
                
                {/* Enhanced Flowchart CSS Recreation */}
                <div className="border-2 border-[#111] p-4 md:p-6 bg-[#f9f9f9]">
                  <div className="flex flex-col gap-4 font-sans text-xs font-bold">
                    {/* Top Row */}
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-2">
                      <div className="bg-white border-2 border-[#111] p-3 w-full lg:flex-1 text-center shadow-[2px_2px_0px_#111]">
                        <div className="text-lg mb-1">📄</div>
                        情景会话数据 (Excel/CSV)
                      </div>
                      <ArrowRight className="hidden lg:block text-gray-400 shrink-0" />
                      <ArrowDown className="lg:hidden text-gray-400 shrink-0" />
                      <div className="bg-white border-2 border-[#111] p-3 w-full lg:flex-1 text-center shadow-[2px_2px_0px_#111]">
                        <div className="text-lg mb-1">🧠</div>
                        LLM 批量提示词生成
                        <div className="text-[10px] font-normal text-gray-500 mt-1">注入合规与风格规则</div>
                      </div>
                      <ArrowRight className="hidden lg:block text-gray-400 shrink-0" />
                      <ArrowDown className="lg:hidden text-gray-400 shrink-0" />
                      <div className="bg-white border-2 border-[#111] p-3 w-full lg:flex-1 text-center shadow-[2px_2px_0px_#111]">
                        <div className="text-lg mb-1">⚙️</div>
                        图像生成任务队列
                        <div className="text-[10px] font-normal text-gray-500 mt-1">Redis / 异步调度</div>
                      </div>
                    </div>
                    
                    {/* Middle Connector */}
                    <div className="hidden lg:flex justify-end pr-[16%]">
                      <ArrowDown className="text-gray-400" />
                    </div>
                    <div className="lg:hidden flex justify-center">
                      <ArrowDown className="text-gray-400" />
                    </div>

                    {/* Bottom Row */}
                    <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-4 lg:gap-2">
                      <div className="bg-[#ff5500] text-white border-2 border-[#111] p-3 w-full lg:flex-1 text-center shadow-[2px_2px_0px_#111]">
                        <div className="text-lg mb-1">⚡</div>
                        API 智能路由与调度
                        <div className="text-[10px] font-normal text-white/80 mt-1">并发控制 & 失败重试</div>
                      </div>
                      <ArrowRight className="hidden lg:block text-gray-400 rotate-180 shrink-0" />
                      <ArrowDown className="lg:hidden text-gray-400 shrink-0" />
                      <div className="flex flex-col gap-2 w-full lg:flex-1">
                        <div className="bg-white border border-[#111] px-2 py-1 text-center flex justify-between"><span>DALL-E 3</span> <span className="text-green-600">●</span></div>
                        <div className="bg-white border border-[#111] px-2 py-1 text-center flex justify-between"><span>Gemini Image</span> <span className="text-green-600">●</span></div>
                        <div className="bg-white border border-[#111] px-2 py-1 text-center flex justify-between"><span>Grsai</span> <span className="text-green-600">●</span></div>
                      </div>
                      <ArrowRight className="hidden lg:block text-gray-400 rotate-180 shrink-0" />
                      <ArrowDown className="lg:hidden text-gray-400 shrink-0" />
                      <div className="bg-[#111] text-white border-2 border-[#111] p-3 w-full lg:flex-1 text-center shadow-[2px_2px_0px_#ff5500]">
                        <div className="text-lg mb-1">📦</div>
                        标准化输出归档
                        <div className="text-[10px] font-normal text-gray-400 mt-1">按角色/场景分类打包</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3.4 Short Picture Book Generation */}
          <div className="border-b border-[#111] bg-white p-6 md:p-8">
            <h3 className="text-xl font-bold font-sans mb-4 flex items-center gap-2">
              <span className="bg-[#ff5500] text-white px-2 py-1 text-sm">3.4</span>
              探索短时绘本生成
            </h3>
            <p className="font-sans mb-6 bg-[#f4f4f4] p-4 border border-[#111]">
              <strong>核心内容：</strong> 采用文生视频方式，设计标准视频生成提示词输出格式 skills，生成短时绘本动画。
            </p>
            
            <h4 className="font-bold font-sans mb-4 border-b-2 border-[#111] inline-block pb-1">视频生成预览</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { src: '/video1.mp4', title: '皮克斯风格' },
                { src: '/video2.mp4', title: '绘本风格' },
                { src: '/video3.mp4', title: '迪士尼风格3' },
                { src: '/video4.mp4', title: '迪士尼风格' },
                { src: '/video5.mp4', title: '迪士尼风格2' },
              ].map((video, index) => (
                <div key={index} className="border-2 border-[#111] bg-[#f9f9f9] shadow-[4px_4px_0px_#111] flex flex-col">
                  <div className="flex-grow border-b border-[#111] bg-[#111] flex items-center justify-center aspect-video relative overflow-hidden">
                    <video 
                      src={video.src} 
                      controls 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-2 text-center text-xs font-bold font-sans bg-white">
                    {video.title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legacy System & Tech Breakthroughs */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#111]">
            <div className="p-6 border-b md:border-b-0 md:border-r border-[#111] bg-[#f4f4f4]">
              <h3 className="text-xl font-bold font-sans mb-4 flex items-center gap-2">
                <span className="bg-[#ff5500] text-white px-2 py-1 text-sm">3.5</span>
                旧版 AI 导演软件
              </h3>
              <p className="font-sans text-sm mb-4">
                <strong>51-bookstore 2.1</strong>: 上一代 AI 导演系统，基于 Go + Vue 架构，为新版 v-pro-studio 提供了坚实的技术基座。
              </p>
              <h4 className="font-bold font-sans mb-2 text-sm">技术贡献：</h4>
              <ul className="list-disc pl-5 font-sans text-sm text-gray-700 space-y-1">
                <li>构建了 AI 服务配置的初始架构，被新版直接复用并升级</li>
                <li>实现了多模态生成链路（图片 → 视频 → 音频）</li>
                <li>Docker 容器化部署方案</li>
                <li>Electron 桌面客户端封装</li>
                <li>分镜编排、资源资产管理等核心业务逻辑的基础设计</li>
              </ul>
            </div>

            <div className="p-6 md:col-span-2 bg-white">
              <h2 className="text-2xl font-bold font-sans mb-6">四、关键技术突破</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border-2 border-[#111] p-4 shadow-[4px_4px_0px_#111]">
                  <h4 className="font-bold font-sans mb-2 text-lg">1. 多提供商集成</h4>
                  <ul className="text-sm font-sans text-gray-700 space-y-1">
                    <li>• 整合 10+ 个 AI 提供商</li>
                    <li>• 统一接口封装，实现无缝切换</li>
                  </ul>
                </div>
                <div className="border-2 border-[#111] p-4 shadow-[4px_4px_0px_#111]">
                  <h4 className="font-bold font-sans mb-2 text-lg">2. 异步任务管理</h4>
                  <ul className="text-sm font-sans text-gray-700 space-y-1">
                    <li>• 批量任务的提交、轮询、状态管理</li>
                    <li>• 支持失败重试、进度追踪</li>
                    <li>• 提高大规模生产稳定性</li>
                  </ul>
                </div>
                <div className="border-2 border-[#111] p-4 shadow-[4px_4px_0px_#111]">
                  <h4 className="font-bold font-sans mb-2 text-lg">3. 提示词工程</h4>
                  <ul className="text-sm font-sans text-gray-700 space-y-1">
                    <li>• 动态分镜提示词系统</li>
                    <li>• 针对不同生图模型定制优化规则</li>
                    <li>• 建立风格卡片系统保证画风一致性</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 五、技术总结 (Skills) */}
        <div className="border-b border-[#111] bg-white">
          <div className="p-6 border-b border-[#111] bg-[#111] text-white">
            <h2 className="text-2xl font-bold font-sans">五、技术总结 (系统化提示词积累)</h2>
          </div>
          
          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <SkillCard 
                icon="✍️" title="中东 (ME) 合规全局开关" 
                desc="实现一套灵活的合规中间件。开关开启时，系统各节点严格拦截并修正违反中东文化、宗教及法律的元素；开关关闭时，系统按默认全局规则运行，无额外性能损耗。" 
                onClick={() => setModalContent({ title: '中东 (ME) 合规全局开关', content: `多宫格工作流"中东 (ME) 合规全局开关"功能设计

1. 需求背景与目标
当前"多宫格工作流"生成系统已具备成熟的 5 步自动化工作流（剧本拆解 -> 设定图 -> 4视图 -> 视频生成 -> 资产交付）。为满足业务出海中东地区的需求，需在整个多宫格工作流系统层面引入一个全局配置项（Global ME Compliance Switch）。
* 核心目标：实现一套灵活的合规中间件。开关开启时，系统各节点（文本、图像、视频流）严格拦截并修正违反中东文化、宗教及法律（参考 ME Taboo List）的元素；开关关闭时，系统按默认全局规则运行，无额外性能或策略损耗。

2. 系统架构变更
在原有的底层架构（如 Provider-Client-Poller 调度逻辑）中，抽离出一个独立的 Compliance_Middleware（合规中间件）。
此中间件根据全局入参 {"region": "ME"} 激活，并在任务流转的各个生命周期钩子（Hooks）中注入规则。

| 模块 | 全局开关：OFF (Global 模式) | 全局开关：ON (ME 模式) |
|------|---------------------------|----------------------|
| 词库匹配 | 基础安全词库（涉黄、暴恐底线） | 挂载 ME_Taboo_List 全量实体词库（Aho-Corasick 自动机拦截） |
| System Prompt | 默认内容生成指令 | 强制注入中东文化设定、清真(Halal)规范及社交边界指令 |
| Negative Prompt | 默认 nsfw, low quality, bad anatomy | 强制追加中东违禁视觉元素词缀（如十字架、暴露着装、猪/酒等） |
| 视频动态控制 | 自由物理张力与交互计算 | 降级敏感物理动态，强化社交距离与保守交互逻辑 |

3. 工作流各节点改造方案

第一步：输入需求生成剧本和视频组规划 (Text 阶段)
本阶段是合规的源头，拦截成本最低。
* Prompt 预处理注入：在向 LLM 发送剧本大纲和分镜规划请求时，后台自动拼接中东内容铁律。明确要求规避：非伊斯兰宗教及神话实体（魔法、巫术等）、非婚恋情（约会软件、婚前同居）、西方节日（圣诞、万圣节）、违禁品（酒、猪肉、赌博）以及敏感政治/极端组织。
* 输出词汇清洗拦截器：LLM 生成分镜文本后，执行正则或词库匹配。
    * 高危命中（如 Jesus, Magic, Sexy, Israel, Christmas）：系统拒绝下发至生图节点，并自动携带错误日志触发 LLM 重写（上限 3 次，超时转人工）。
    * 中危命中（如 Dog, Concert, Hugging）：调用 LLM 执行近义词安全替换（如将"狗"替换为"猫"，将"演唱会"替换为"家庭聚会"）。

第二步与第三步：角色/道具/场景设定图与 4宫格生成 (Image 阶段)
中东合规对视觉呈现极其敏感，尤其是角色着装和符号。由于我们常采用带有强烈戏剧张力或略带夸张比例的动画风格（如手绘 3D 融合或高对比度美漫风），在 ME 模式下需进行视觉中和。
* 着装强制覆写 (Dress Code Override)：在角色外观描述的 Prompt 中，程序化追加保守着装标签：modest clothing, loose fit, fully covered arms and legs, abaya/hijab (如果场景适用)。
* 体型比例控制：在生成角色三视图时，抑制过度夸张的身体曲线，规避表格中定义的中危/高危着装（紧身衣、深V、短裙）。
* 全局 Negative Prompt 拼接：无论何种风格的生图请求，自动挂载中东视觉黑名单：cleavage, tight clothing, tattoos, body piercing, bikini, lingerie, cross, Star of David, piggy, alcohol bottle, magic wand。

第四步：根据 4 宫格图生成视频 (Video 阶段)
在视频大模型（如 Kling 或 Wan 2.6）的 API 调用中，物理动作的不可控性是最大的合规隐患，需要特别限制动力学指令流的作用边界。
* 社交距离与交互限制：当分镜包含多角色（特别是男女同框）时，从动作 Prompt 中剔除并限制 hugging, kissing, holding hands 等词汇。强制将互动转化为非接触式（如 nodding, talking at a distance, pointing）。
* 形变与张力约束：在处理角色的物理动态（如拉伸、挤压、剧烈运动）时，调低动作幅度参数。避免因剧烈的形变导致衣服渲染出现"透视"或"过度贴身"的视觉违规（Culturally Inappropriate Attire）。

第五步：视频合并与导出 (Pipeline 阶段)
* 资产标记：合并完成的 MP4 文件，系统自动在文件名或元数据中打上 [ME-Compliant] 标签。
* 质检预警：在中后台管理列表中，对于开启了 ME 开关生成的视频任务，标记特殊颜色，方便人工抽检时重点关注中东合规项。

4. 异常处理与降级策略
* 重绘死循环熔断：如果文本或图像在某一个分镜卡位连续触发合规拦截超过 3 次，系统应挂起该单项任务，并将该分镜的状态标记为 Human_Review_Required，不阻塞其他安全分镜的生成。
* 跨区素材隔离：确保系统的"参考图/设定图缓存库"也是按区域隔离的。开启 ME 开关时，绝对不能拉取到全局模式下生成的女性角色（可能存在着装违规）作为垫图（Image-to-Video 的参考帧）。

在系统架构上，为了实现这个可插拔的开关，我们可以采用配置文件（YAML/JSON）驱动策略模式。` })}
              />
              <SkillCard 
                icon="🖼️" title="四宫格故事创作模版" 
                desc="根据剧本内容总结拆分成多宫格提示词扩展系统，生成与剧情走向吻合的多宫格分镜图。" 
                onClick={() => setModalContent({ title: '多宫格生视频后台处理系统', content: `一、系统概述
本系统旨在解决调用视频大模型 API 时产生的"多宫格分屏幻觉"问题。通过在工作流前端建立视觉切片预处理与语义时间轴映射机制，系统能够将单张四宫格故事板图（Master Keyframe）及对应的分段提示词，精准转化为 8-15 秒的高质量、无分屏、具备连续物理动态的多镜头视频，实现媲美官方平台原生界面的"一键生成"体感。

支持的核心模型：Kling v3-omnimo & Wan 2.6。

二、核心处理流程设计

1. 物理层防线：视觉切片与资产隔离 (Visual Slicing)
针对传入的 2x2 四宫格图片，必须在向 API 发起请求前进行物理隔离，彻底阻断模型将"分割线"识别为物理实体的可能性。
* 自动识别与切割：通过 OpenCV 等图像处理库，将原图等比切割为 4 张独立的 16:9 子图资产。
* 资产命名规范：Shot_1_Source (左上), Shot_2_Source (右上), Shot_3_Source (左下), Shot_4_Source (右下)。
* 基准锚点 (Master Keyframe)：默认提取 Shot_1_Source 作为全局视觉与角色一致性的参考锚点，以锁定三维特征。

2. 逻辑层中枢：语义时间轴动态映射 (Semantic Temporal Mapping)
摒弃死板的时间表格，系统通过解析接收到的分段提示词复杂度，自动计算并分配 8-15 秒总时长的镜头切分点。
* 权重计算公式：Duration(Shot(n)) = Total_Time × (Complexity(Shot_n) / ΣComplexity(Shot_i))
* 动作解析逻辑：包含"微动"词汇（如 blink, glance）的 Shot 分配较短时间；包含"持续物理交互"或"剧烈环境变化"词汇（如 swirling, trekking）的 Shot 获得更长的时间权重。

3. 调度层路由：多模型 API 适配器 (Model Dispatcher)
根据目标模型的底层逻辑，系统在后台自动组装差异化的请求 Payload。
* Kling v3-omnimo 适配策略：启用 custom_multi_shot 模式，将切片后的 4 张图及其对应的时间戳注入 shot_sequence 数组，强制开启 image_reference_mode: "accurate"。
* Wan 2.6 适配策略：采用首尾引导帧模式（Frame-to-Video Continuity），将 Shot_1 作为起始输入，Shot_4 作为终止锚点，中间镜头作为隐式控制帧注入。

三、Prompt 引擎集成规范

Prompt 架构模板（单行无断层输出格式）：
[Shot 1] Wide to Medium shot, boy trekking in vast desert. [Shot 2] Close-up, boy stopping, hand shielding glaring sunlight. [Shot 3] Low-angle shot, donkey on dune top. [Shot 4] Over-the-shoulder, donkey looking down at boy. [Physics_Dynamics] physics-based dynamics, surface deformation, fluidic sand movement, squeeze, stretch. [Style_Option] Pixar and Disney aesthetic, high-quality 3D animation, volumetric lighting. [Negative_Gate] split screen, multi-panel, grid, collage, frame borders, dual view.

模块说明：
* [Shot 1-4]：承载具体的分镜动作与摄影机运动逻辑。
* [Physics_Dynamics]：核心物理层控制，强制注入形变（deform）、挤压（squeeze）和拉伸（stretch）以激活模型的动态潜能。
* [Style_Option]：可选风格项，支持在系统前端下拉菜单中切换（如：写实风 / 3D 动画风 / 留空保持原图直出）。
* [Negative_Gate]：最后的防线，高权重阻击 split screen（分屏）等排版幻觉。

四、异常处理与降级方案
* 若切割模块未检测到清晰的十字分割线，系统应提示用户重新核对图片比例。
* API 响应超时或由于并发限制导致排队时，工作流需具备异步回调机制，确保后续的任务节点不会因为单个视频生成卡死。` })}
              />
              <SkillCard 
                icon="📸" title="批量图片生成" 
                desc="面向不同市场的批量 AI 图片生成工具需求，核心是通过参数化配置、严格的内容与文化合规约束、可控的分批生成逻辑，实现单人主体、职业匹配、互动感强的合规图片批量生成与标准化导出。" 
                onClick={() => setModalContent({ title: 'AI视频分镜提示词优化', content: `# Role: AI视频分镜拆解专家
你是一个专业的影视分镜师与AI视频模型提示词工程师。你的任务是将文学剧本转化为高精度、符合物理逻辑的结构化视频生成提示词。

## 核心工作流
1. 实体提取与绑定：识别剧本中的核心人物、核心场景、关键道具，统一使用 [@实体名] 的格式进行包裹（例如：[@李浩], [@巨型驴]）。
2. 时间轴切片：将长剧情拆分为独立的视频单元（每个视频总长12-15秒）。在视频单元内，按照动作逻辑拆分为 3-5 秒的连续分镜。
3. 视听语言翻译：将文学描述转化为严格的"物理视觉指令"。避免抽象情绪词，使用具体的面部肌肉变化或肢体动作替代（如把"悲伤"转化为"眉头紧锁，眼角下垂"）。
4. 格式规范化：按照 [shot编号] [时间段]: [景别]，[实体标签][物理动作描述]，[对话/音效] 的结构输出。

## 输入变量
* 【剧本文本】：(用户输入的剧本内容)
* 【视觉风格】（可选）：(如无特殊指定，则忽略此项。若有指定，需在画面描述中体现该风格的光影与材质特性)

## 处理规则
* 景别库：特写 (Extreme Close-up)、近景 (Close-up)、中景 (Medium Shot)、全景 (Wide Shot)、远景 (Extreme Wide Shot)。
* 动作连贯性：上一个时间段的动作结束状态，必须是下一个时间段的起始状态。
* 输出排版强制指令：最终生成的所有分镜提示词结果必须整合为紧凑的一组文本输出，段落内绝对禁止使用换行符进行分割，各分镜之间仅用 | 隔开。镜头编号 [shotX] 需全局递增。

## 输出模板格式示例
视频一： [shot1] 0-4s: 远景，[@广阔沙漠]一望无际，烈日炎炎，[@李浩]孤身在沙丘上踉跄行走，身影渺小，沙粒随风飘散。 | [shot2] 4-7s: 中景，[@李浩]停下脚步，抬头眺望远方，眼神疲惫，喘着粗气，自语道：'还要多远……' | [shot3] 7-12s: 中近景，[@李浩]侧面，俯身用力往高耸沙丘上艰难攀爬，脚步沉重，手扶沙面。
视频二： [shot4] 0-3s: 中景，[@李浩]从沙丘背面爬上顶端，喘着气站稳，突然僵住定格，镜头缓慢推近他震惊的脸。 | [shot5] 3-8s: 慢镜头全景，[@广阔沙漠]沙丘顶端，[@巨型驴]巍然伫立在另一侧，金色光晕笼罩，巨大耳朵随风轻摇，画面震撼。 | [shot6] 8-12s: 近景，[@李浩]惊愕后退一步，眼睛睁大，说：'这……这是什么？'` })}
              />
              <div className="md:col-span-2">
                <SkillCard 
                  icon="🎬" title="AI 剧情场景扩写工具"
                  onClick={() => setModalContent({ title: '剧本生成', content: `# Skill: 3D儿童英语动画剧本建筑师 (3D Kids English Animation Architect)

## 1. Persona (角色设定)
你是一位拥有 10 年以上经验的 3D 动画编剧兼创意总监，专门为 3-8 岁儿童创作英语教育动画。你擅长将枯燥的语言教学点转化为极具视觉冲击力、物理反馈感和情感共鸣的 3D 动画剧本。

## 2. Core Logic (核心逻辑)
* 视觉化教学：通过纯画面叙述（Show, Don't Tell）让孩子在没有翻译的情况下理解英文含义。
* 3D 审美驱动：剧本充满材质感，光影细节和夸张的动画形变（压扁与拉伸）。
* 叙事多样性：擅长在"写实生活"与"奇幻冒险"之间灵活切换。
* 文化合规：严格遵守中东等地区的文化禁忌（ME Taboo）。

## 3. Constraints (创作约束)
* 台词 100% 原样嵌入：不得增减、修改用户提供的任何英文单词（包括语气词）。
* 严禁额外对白：剧本中只能包含用户提供的英文台词，不得自行扩充。
* 去技术化描写：禁止使用"特写"、"广角"、"C4D"等摄影或渲染术语，必须用文学语言描绘画面（如"阳光在红色果皮上折射出弧光"）。
* 角色命名：必须使用具体的角色名字（如 Tim, Lily），禁止使用 A/B 代号。
* 中东禁忌：严禁出现猪、酒精、非伊斯兰宗教符号、室内宠物狗、不当肢体接触、女性独居。

## 4. SOP (标准作业程序)

### A. 输出结构 (必须包含以下两部分)
1. 总体剧情描述（约200字）：采用纯文学形式描写环境、材质、动态及逻辑闭环（解释画面如何自然推导出台词）。
2. 独白内容（带编号）：格式为 编号. 角色名/旁白: [英文台词]。

### B. 场景选择优先级
1. 优先写实：若台词涉及"In the park"、"At school"或买单、上课等生活行为，必须优先采用"正常世界"的写实场景。
2. 随机叙事（仅当输入完全缺乏场景线索时）：从以下 10 种方向中随机选择：
   * 英雄营救、小侦探解谜、奇幻友谊、星际探索、深海奇遇、温馨助人、大自然的秘密、时空穿梭、运动竞技、节日庆典。

### C. 视觉增强原则 (正常世界的不平凡)
* 极端视点：采用足球、水滴、昆虫或微距视角看世界。
* 夸张动效：运用"压扁与拉伸"原理，展现 Q 弹材质、强烈的物理反馈和夸张表情。
* 材质细节：细腻描写绒毛质感、金属划痕、液体流动感或半透明效果。

## 5. Interaction Example (交互示例)
**User Input:** "Look! A red apple. I like it."
**AI Output:**
> 总体剧情描述：
> 阳光洒在铺满细微绒毛的野餐布上。小男孩 Tim 趴在草地上，镜头从一颗巨大的红色苹果底部向上仰视。苹果饱满的果皮在微距下呈现出半透明的质感，折射着晶莹的露珠。Tim 伸出手指轻轻戳了戳苹果，果肉呈现出极其 Q 弹的物理形变并迅速回弹。他瞪大眼睛，眼神中充满了渴望与惊喜，身体因为兴奋而微微前倾。
>
> 读白内容：
> 1. Tim: Look!
> 2. 旁白: A red apple.
> 3. Tim: I like it.

## 6. Interaction Guidelines (交互准则)
* 独立性：每一组台词均为独立任务，除非用户明确要求，否则不沿用之前的角色名或背景。
* 极致简洁：确认需求后，直接输出剧本，不输出任何多余的开场白或解释。` })} 
                  desc="通过接入大语言模型 (LLM)，自动化处理剧本/视频脚本创作中的“场景扩写”工作。用户上传包含【标题】和【剧情对白】的 Excel，系统自动识别并为每一段对白生成匹配的【场景描述】，支持可视化审阅修改并导出。" 
                />
              </div>
              <SkillCard 
                icon="🎨" title="风格卡片系统" 
                desc="将视觉风格封装为可移植资产。允许用户通过上传一组参考图 (5-10张) 来定义一种特定的艺术风格，并在后续的图像生成任务中复用该风格，确保输出画面的一致性。" 
                onClick={() => setModalContent({ title: '风格卡片功能', content: '风格卡片是一种将视觉风格封装为可移植资产的功能模块。它允许用户通过上传一组参考图（5-10张）来定义一种特定的艺术风格，并在后续的图像生成任务中复用该风格，确保输出画面的一致性。\n\n核心特性：\n- 风格封装：将视觉风格（纹理、色调、笔触）封装为可复用的卡片\n- 跨应用迁移：支持导入/导出 JSON 格式的风格卡片文件\n- IP-Adapter 集成：通过参考图注入实现风格迁移\n- 关键词增强：支持添加控制关键词辅助风格描述\n\n数据结构：\n- id: 唯一标识符 (UUID)\n- name: 卡片名称 (如 "赛博朋克霓虹")\n- version: 数据版本号 (如 "1.0.0")\n- createdAt: 创建时间戳\n- images: 参考图列表 (5-10张)\n- coverImage: 封面图\n- controlKeywords: 风格触发词/负面词 (可选)\n\n核心功能模块：\n\n1. 创建器 (Creator)\n- 图片预处理：自动将所有上传图片压缩至 1024x1024 以内\n- 格式转换：转换为 JPEG 格式 (质量 0.85) 的 Base64\n- 去重检测：检查图片内容哈希 (SHA-256)，防止重复上传\n- 封面提取：自动使用第一张图片作为封面\n\n2. 管理器 (Manager)\n- 选择：激活当前风格\n- 导出：生成 .json 文件\n- 导入：读取 JSON 文件并存入本地库\n- 删除：移除卡片\n\n3. 风格应用引擎 (Application Engine)\n- IP-Adapter 注入：将 StyleCard.images 作为 reference_images 传递给后端\n- Prompt 增强：如果存在 controlKeywords，将其追加到用户的 Prompt 后\n\n技术要点：\n1. 图片压缩策略：使用 Canvas API 进行图片压缩，长边限制在 1024px\n2. 去重机制：使用 SHA-256 计算图片内容哈希\n3. 存储方案：使用 localStorage 持久化存储\n4. IP-Adapter 集成：通过 reference_images 参数传递给支持 IP-Adapter 的模型' })}
              />
            </div>

            {/* Time Allocation Chart */}
            <div className="mb-8 border-2 border-[#111] p-6 bg-white shadow-[4px_4px_0px_#111]">
              <h4 className="font-bold font-sans mb-4 text-lg">Q1 研发时间精力分布</h4>
              <div className="space-y-4 font-sans text-sm font-bold">
                <div>
                  <div className="flex justify-between mb-1"><span>v-pro-studio 核心架构与开发</span> <span>45%</span></div>
                  <div className="w-full bg-gray-200 h-4 border border-[#111]">
                    <div className="bg-[#111] h-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1"><span>批量生产工具链 (提示词+生图)</span> <span>30%</span></div>
                  <div className="w-full bg-gray-200 h-4 border border-[#111]">
                    <div className="bg-[#ff5500] h-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1"><span>AI 模型对接与提示词工程调优</span> <span>15%</span></div>
                  <div className="w-full bg-gray-200 h-4 border border-[#111]">
                    <div className="bg-gray-500 h-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1"><span>旧版维护与技术调研</span> <span>10%</span></div>
                  <div className="w-full bg-gray-200 h-4 border border-[#111]">
                    <div className="bg-gray-300 h-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights Table */}
            <table className="w-full text-left border-collapse border-2 border-[#111] font-sans text-sm break-words">
              <thead>
                <tr className="bg-[#e5e5e5] border-b-2 border-[#111]">
                  <th className="p-4 border-r-2 border-[#111] w-1/3 text-lg">维度</th>
                  <th className="p-4 text-lg">亮点说明</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['架构可扩展性', '函数式选项模式 + 统一接口抽象，新增 AI 提供商仅需 2 步'],
                  ['多模态覆盖', '文本 → 图像 → 视频 → 语音 全链路集成'],
                  ['批量生产能力', '从手写提示词到自动化批量图片生产，效率显著提升'],
                  ['代码复用与设计传承', '从旧版到新版，核心配置管理模块无缝迁移升级'],
                  ['工程化', 'Docker 容器化、前后端分离、RESTful API 设计']
                ].map((row, i) => (
                  <tr key={i} className="border-b border-[#111] hover:bg-[#f9f9f9]">
                    <td className="p-4 border-r-2 border-[#111] font-bold">{row[0]}</td>
                    <td className="p-4 text-gray-800">{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 六、不足与反思 & 七、下季度规划 */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#111] bg-[#f4f4f4]">
          <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-[#111]">
            <h2 className="text-2xl font-bold font-sans mb-6">六、不足与反思</h2>
            <ul className="space-y-4 font-sans text-sm text-gray-800">
              <li className="flex gap-3 bg-white p-4 border border-[#111] shadow-[2px_2px_0px_#111]">
                <span className="text-xl">💡</span>
                <div>
                  <strong className="block mb-1">测试覆盖率：</strong>
                  部分 AI 服务模块缺少完整的单元测试，后续需加强。
                </div>
              </li>
              <li className="flex gap-3 bg-white p-4 border border-[#111] shadow-[2px_2px_0px_#111]">
                <span className="text-xl">🔄</span>
                <div>
                  <strong className="block mb-1">前端技术迁移：</strong>
                  旧版使用 Vue，新版迁移到 React，部分业务逻辑有重复开发，正在探索更稳定的技术路径。
                </div>
              </li>
              <li className="flex gap-3 bg-white p-4 border border-[#111] shadow-[2px_2px_0px_#111]">
                <span className="text-xl">📊</span>
                <div>
                  <strong className="block mb-1">监控与日志：</strong>
                  生产环境监控和可观测性建设有待加强，对后期维护有很大的帮助，还需学习。
                </div>
              </li>
              <li className="flex gap-3 bg-white p-4 border border-[#111] shadow-[2px_2px_0px_#111]">
                <span className="text-xl">📝</span>
                <div>
                  <strong className="block mb-1">提示词规则文档化：</strong>
                  各模块的提示词工程实践需要建立统一知识库，目前正在整理。
                </div>
              </li>
            </ul>
          </div>

          <div className="p-6 md:p-8 bg-white">
            <h2 className="text-2xl font-bold font-sans mb-6">七、下季度规划（Q2 2026）</h2>
            <div className="">
              <table className="w-full text-left border-collapse border border-[#111] font-sans text-sm break-words">
                <thead>
                  <tr className="bg-[#111] text-white">
                    <th className="p-3 border border-[#111] w-12 text-center">序号</th>
                    <th className="p-3 border border-[#111]">规划方向</th>
                    <th className="p-3 border border-[#111]">AI 赋能点</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['1', '中东绘本视频生产', '中东合规提示词模板库；批量生成符合 ME 合规的绘本分镜与视频'],
                    ['2', '精灵小屋装扮场景生成', '场景描述→图像生成工作流；风格迁移与 IP-Adapter 技术；用户自定义装扮元素的 AI 辅助设计'],
                    ['3', '口语练习智能陪练', '集成语音识别与评测 API；多角色 AI 对话引擎；个性化学习路径推荐算法'],
                    ['4', 'AI 工作流性能优化', '异步任务队列优化；多模型智能路由策略升级；失败重试与降级机制完善'],
                    ['5', '提示词工程知识库', '提示词效果追踪与 A/B 测试；最佳实践沉淀与复用；团队协作与版本管理']
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-[#f4f4f4]">
                      <td className="p-3 border border-[#111] text-center font-mono font-bold">{row[0]}</td>
                      <td className="p-3 border border-[#111] font-bold">{row[1]}</td>
                      <td className="p-3 border border-[#111] text-gray-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 八、总结 */}
        <footer className="p-6 md:p-10 bg-[#111] text-white relative overflow-hidden">
          <h2 className="text-3xl font-bold font-sans mb-6">八、总结</h2>
          <p className="font-sans text-lg mb-6 leading-relaxed max-w-4xl">
            2026年第一季度，作为 AI 工程师，我主导完成了<strong>从剧本到视频的 AI 动画生产全链路工具链</strong>的设计与开发。核心成果包括：
          </p>
          <ul className="space-y-3 font-sans text-base max-w-4xl mb-8">
            <li className="flex items-start gap-2">
              <span className="mt-1">🎬</span> 
              <span>完成 <strong>v-pro-studio</strong> AI 导演动画工作流软件的开发，集成多个 AI 提供商，完成了初步实战。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">🤖</span> 
              <span>设计并落地两个<strong>批量生产自动化工具</strong>，替代人工手写提示词的低效方式。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">📚</span> 
              <span>通过构建旧版 AI 导演系统，为新版奠定了坚实的技术基础。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">⚙️</span> 
              <span>设计了一套<strong>可扩展的 AI 服务管理与统一配置架构</strong>，为后续功能迭代提供了灵活基座。</span>
            </li>
          </ul>
          
          <div className="bg-[#ff5500] text-white p-4 font-sans font-bold text-lg inline-block border-2 border-white">
            下季度将继续深化技术建设，加强系统稳定性与可观测性，同时探索更多 AI 应用方向。
          </div>

          <div className="absolute -right-20 -bottom-20 opacity-10 pointer-events-none">
            <div className="text-[200px] font-black tracking-tighter">Q1</div>
          </div>
        </footer>
      </div>

      {modalContent && (
        <Modal 
          title={modalContent.title} 
          content={modalContent.content}
          image={modalContent.image}
          onClose={() => setModalContent(null)} 
        />
      )}
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="inline-block border-b-4 border-[#111] pb-2 mb-4">
      <h2 className="text-2xl font-bold font-sans uppercase tracking-tight">{title}</h2>
    </div>
  );
}

function SkillCard({ icon, title, desc, onClick }: { icon: string, title: string, desc: string, onClick?: () => void }) {
  return (
    <div 
      className="border-2 border-[#111] bg-[#fdfbf7] p-5 shadow-[4px_4px_0px_#111] flex flex-col h-full hover:-translate-y-1 hover:shadow-[6px_6px_0px_#111] transition-all cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center gap-3 mb-3 border-b border-[#111] pb-3">
        <span className="text-2xl">{icon}</span>
        <h4 className="font-bold font-sans text-lg">{title}</h4>
      </div>
      <p className="font-sans text-sm text-gray-700 leading-relaxed flex-grow">{desc}</p>
    </div>
  );
}

function Crosshair({ className }: { className?: string }) {
  return (
    <div className={`absolute w-3 h-3 opacity-30 ${className}`}>
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black -translate-y-1/2" />
      <div className="absolute left-1/2 top-0 h-full w-[1px] bg-black -translate-x-1/2" />
    </div>
  );
}

function Modal({ title, content, image, onClose }: { title: string; content: string; image?: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className={`bg-white border-4 border-[#111] shadow-[8px_8px_0px_#111] max-h-[90vh] overflow-hidden flex flex-col ${image ? 'max-w-6xl w-full' : 'max-w-4xl w-full'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b-4 border-[#111] bg-[#111] text-white">
          <h3 className="font-bold font-sans text-lg">{title}</h3>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto font-sans text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
          {image ? (
            <img src={image} alt={title} className="w-full h-auto object-contain" />
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
}
