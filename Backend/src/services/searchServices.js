const Entry = require('../models/Entry');
const Notebook = require('../models/Notebook');
const Tag = require('../models/Tag');

const getSearch = async ({
    user,
    search = "",
    sortBy = "",
    order = "desc",
    notebookPage = "",
    notebookLimit = "",
    entryPage = "",
    entryLimit = "",
    tagPage = "",
    tagLimit = ""
}) => {
    if (typeof search !== 'string' || !search.trim()) {
        const error = new Error('Empty query.');
        error.status = 400;
        throw error;
    }
    const escapedSearchValue = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const currentNotebookPage = Math.max(1, Number(notebookPage) || 1);
    const currentEntryPage = Math.max(1, Number(entryPage) || 1);
    const currentTagPage = Math.max(1, Number(tagPage) || 1);
    const notebookPageSize = Math.min(50, Math.max(1, Number(notebookLimit) || 5));
    const entryPageSize = Math.min(50, Math.max(1, Number(entryLimit) || 5));
    const tagPageSize = Math.min(50, Math.max(1, Number(tagLimit) || 5));

    const notebookSkip = (currentNotebookPage - 1) * notebookPageSize;
    const entrySkip = (currentEntryPage - 1) * entryPageSize;
    const tagSkip = (currentTagPage - 1) * tagPageSize;

    const searchFields = {
        Notebook: [
            "title", "description"
        ],
        Entry: [
            "title", "description", "content", "problemDetails.platform",
            "problemDetails.externalProblemId", "problemDetails.difficulty",
            "problemDetails.solutionLanguage", "problemDetails.trigger",
            "problemDetails.mistake", "problemDetails.keyInsight",
            "problemDetails.pattern", "problemDetails.revisionNote",
            "resourceDetails.platform", "resourceDetails.resourceType"
        ],
        Tag: [
            "name", "normalizedName"
        ]
    };
    const notebookSearchConditions = searchFields.Notebook.map((field) => ({
        [field]: {
            $regex: escapedSearchValue,
            $options: "i"
        }
    }));
    const entrySearchConditions = searchFields.Entry.map((field) => ({
        [field]: {
            $regex: escapedSearchValue,
            $options: "i"
        }
    }));
    const tagSearchConditions = searchFields.Tag.map((field) => ({
        [field]: {
            $regex: escapedSearchValue,
            $options: "i"
        }
    }));

    const [notebooks, entries, tags, notebookCount, entryCount, tagCount] = await Promise.all([
        Notebook.find({
            user: user,
            $or: notebookSearchConditions
        }).skip(notebookSkip).limit(notebookPageSize),
        Entry.find({
            user: user,
            $or: entrySearchConditions
        }).skip(entrySkip).limit(entryPageSize).populate('notebook', 'title'),
        Tag.find({
            user: user,
            $or: tagSearchConditions
        }).skip(tagSkip).limit(tagPageSize),
        Notebook.countDocuments({
            user: user,
            $or: notebookSearchConditions
        }),
        Entry.countDocuments({
            user: user,
            $or: entrySearchConditions
        }),
        Tag.countDocuments({
            user: user,
            $or: tagSearchConditions
        })
    ]);

    return {
        notebooks,
        entries,
        tags,
        notebooksPagination: {
            notebookCount,
            page: currentNotebookPage,
            limit: notebookPageSize,
            totalPages: Math.ceil(notebookCount / notebookPageSize)
        },
        entriesPagination: {
            entryCount,
            page: currentEntryPage,
            limit: entryPageSize,
            totalPages: Math.ceil(entryCount / entryPageSize)
        },
        tagsPagination: {
            tagCount,
            page: currentTagPage,
            limit: tagPageSize,
            totalPages: Math.ceil(tagCount / tagPageSize)
        }
    };
};

module.exports = { getSearch };