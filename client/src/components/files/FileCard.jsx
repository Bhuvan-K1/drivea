import React from 'react'
import { formatBytes, getFileIcon } from '../../assets/assets'
import { ItemDropdown } from '../ui/ItemDropdown'
import { format } from 'date-fns'

const FileCard = ({ file, onPreview, onShare, onRename, onMove, onDelete }) => {
    return (
        <div className='group relative bg-white border border-slate-200 hover:border-orange-200 rounded-2xl p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between'>

            <div className='flex items-start gap-3 mb-3 pr-7'>
                <div className='p-2.5 rounded-xl bg-slate-50 border border-slate-100'>
                    {getFileIcon(file.mime_type, "size-6")}
                </div>

                <div className='min-w-0 flex-1'>
                    <h4 className='text-sm font-medium text-slate-800 truncate group-hover:text-orange-700 transition-colors' title={file.name}>
                        {file.name}
                    </h4>
                    <div className='flex items-center justify-between text-[11px] text-slate-500 mt-1'>
                        <span>{formatBytes(file.size)}</span>
                        <span>{format(new Date(file.created_at), "MMM d, yyyy")}</span>
                    </div>
                </div>
            </div>

            <div className='absolute top-3 right-3 z-10'>
                <ItemDropdown item={file} onPreview={onPreview} onShare={onShare} onRename={onRename} onMove={onMove} onDelete={onDelete} />
            </div>
        </div>
    )
}

export default FileCard
