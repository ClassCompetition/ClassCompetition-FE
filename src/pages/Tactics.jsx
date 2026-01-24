import { useState } from 'react'
import { TacticsHeader } from '@/components/tactics/TacticsHeader'
import { TacticsControls } from '@/components/tactics/TacticsControls'
import { TacticalBoardV0 } from '@/components/tactics/TacticalBoardV0'
import { SavedFormations } from '@/components/tactics/SavedFormations'
import { initialPositions } from '@/components/tactics/boardUtils'

export default function Tactics() {
  const [boardType, setBoardType] = useState('lol')
  const [positions, setPositions] = useState(initialPositions.lol)
  const [isPublic, setIsPublic] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [draggingId, setDraggingId] = useState(null)

  // Change board type
  const handleBoardTypeChange = (type) => {
    setBoardType(type)
    setPositions(initialPositions[type])
  }

  // Reset positions
  const handleReset = () => {
    setPositions(initialPositions[boardType])
  }

  // Save positions
  const handleSave = async () => {
    setIsSaving(true)
    console.log('[v0] Saving tactical positions:', positions)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  // Update position
  const handlePositionChange = (id, x, y) => {
    setPositions((prev) => prev.map((p) => (p.id === id ? { ...p, x, y } : p)))
  }

  return (
    <div className='space-y-6'>
      <TacticsHeader onReset={handleReset} onSave={handleSave} isSaving={isSaving} />

      <div className='grid gap-6 lg:grid-cols-4'>
        <TacticsControls
          boardType={boardType}
          onBoardTypeChange={handleBoardTypeChange}
          isPublic={isPublic}
          onPublicChange={setIsPublic}
          positions={positions}
        />

        <TacticalBoardV0
          boardType={boardType}
          positions={positions}
          onPositionChange={handlePositionChange}
          draggingId={draggingId}
          onDraggingChange={setDraggingId}
        />
      </div>

      <SavedFormations />
    </div>
  )
}
